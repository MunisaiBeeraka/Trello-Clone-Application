import React, { useState, useEffect } from "react";
import Search from "./Search";
import { saveToStorage, getFromStorage } from "../storage/localstorage";
import TaskModal from "./TaskModal";

function Card() {
  const [showAddTask, setShowAddTask] = useState(false);
  const [currentList, setCurrentList] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [dueDateFilter, setDueDateFilter] = useState("all");

  const [tasks, setTasks] = useState(() => {
    const stored = getFromStorage("tasks");
    return stored && stored.todo && stored.inProgress && stored.done
      ? stored
      : { todo: [], inProgress: [], done: [] };
  });

  useEffect(() => {
    saveToStorage("tasks", tasks);
  }, [tasks]);

  const [editTaskInfo, setEditTaskInfo] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("medium");

  function filterTasks(taskList) {
  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDate = today.getDate();

  return (taskList || []).filter((task) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(term) ||
      task.description.toLowerCase().includes(term);

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    let matchesDueDate = true;

    if (dueDateFilter !== "all" && task.deadline) {
      const taskDate = new Date(task.deadline);
      if (!isNaN(taskDate)) {
        const taskYear = taskDate.getFullYear();
        const taskMonth = taskDate.getMonth();
        const taskDay = taskDate.getDate();

        if (dueDateFilter === "today") {
          matchesDueDate =
            taskYear === currentYear &&
            taskMonth === currentMonth &&
            taskDay === currentDate;
        } else if (dueDateFilter === "week") {
          const weekLater = new Date(today);
          weekLater.setDate(currentDate + 7);
          matchesDueDate = taskDate >= today && taskDate <= weekLater;
        } else if (dueDateFilter === "month") {
          matchesDueDate =
            taskYear === currentYear && taskMonth === currentMonth;
        }
      }
    }

    return matchesSearch && matchesPriority && matchesDueDate;
  });
}

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editTaskInfo) {
      setTasks((prevTasks) => ({
        ...prevTasks,
        [currentList]: prevTasks[currentList].map((task) =>
          task.id === editTaskInfo.id
            ? { ...task, title, description, deadline, priority }
            : task
        ),
      }));
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        deadline,
        priority,
      };
      setTasks((prevTasks) => ({
        ...prevTasks,
        [currentList]: [...(prevTasks[currentList] || []), newTask],
      }));
    }
    setShowAddTask(false);
    setEditTaskInfo(null);
  }

  function openAddTask(listName) {
    setCurrentList(listName);
    setShowAddTask(true);
    setEditTaskInfo(null);
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("medium");
  }

  function openEditTask(listName, task) {
    setCurrentList(listName);
    setShowAddTask(true);
    setEditTaskInfo({ id: task.id, listName });
    setTitle(task.title);
    setDescription(task.description);
    setDeadline(task.deadline);
    setPriority(task.priority);
  }

  function deleteTask(listName, taskId) {
    setTasks((prevTasks) => ({
      ...prevTasks,
      [listName]: (prevTasks[listName] || []).filter(
        (task) => task.id !== taskId
      ),
    }));
  }

  function onDragStart(e, draggedTask, sourceList) {
    e.dataTransfer.setData("taskId", draggedTask.id);
    e.dataTransfer.setData("sourceList", sourceList);
  }

  function onDragOver(e) {
    e.preventDefault();
  }

  function onDrop(e, targetList) {
    e.preventDefault();
    const taskId = Number(e.dataTransfer.getData("taskId"));
    const sourceList = e.dataTransfer.getData("sourceList");

    if (sourceList === targetList) return;

    const taskToMove = (tasks[sourceList] || []).find(
      (task) => task.id === taskId
    );
    if (!taskToMove) return;

    setTasks((prevTasks) => {
      const sourceTasks = (prevTasks[sourceList] || []).filter(
        (task) => task.id !== taskId
      );
      const targetTasks = [...(prevTasks[targetList] || []), taskToMove];
      return {
        ...prevTasks,
        [sourceList]: sourceTasks,
        [targetList]: targetTasks,
      };
    });
  }

  const filteredTodo =
    statusFilter === "all" || statusFilter === "todo"
      ? filterTasks(tasks.todo)
      : [];
  const filteredInProgress =
    statusFilter === "all" || statusFilter === "inProgress"
      ? filterTasks(tasks.inProgress)
      : [];
  const filteredDone =
    statusFilter === "all" || statusFilter === "done"
      ? filterTasks(tasks.done)
      : [];

  function renderTaskFiltered(taskList, listName) {
    return taskList.map((task) => (
      <div
        key={task.id}
        className="task_card"
        draggable
        onDragStart={(e) => onDragStart(e, task, listName)}
      >
        <h4 className="task_title">{task.title}</h4>
        <p className="task_description">{task.description}</p>
        <small className="task_info">
          Due Date: {task.deadline} | Priority: {task.priority}
        </small>
        <div>
          <button
            className="edit_button"
            onClick={() => openEditTask(listName, task)}
          >
            Edit
          </button>
          <button
            className="delete_button"
            onClick={() => deleteTask(listName, task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    ));
  }

  return (
    <>
      <Search
        openAddTask={openAddTask}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        dueDateFilter={dueDateFilter}
        setDueDateFilter={setDueDateFilter}
      />

      <div className="main_card">
        <div
          className="card_1"
          onDragOver={onDragOver}
          onDrop={(e) => onDrop(e, "todo")}
        >
          <div className="card_header">
            <strong className="card_title">To Do</strong>
            <span className="count">Count: ({filteredTodo.length})</span>
            <button
              onClick={() => openAddTask("todo")}
              className="add_button"
            >
              + Add
            </button>
          </div>
          <div className="task_list">{renderTaskFiltered(filteredTodo, "todo")}</div>
        </div>

        <div
          className="card_2"
          onDragOver={onDragOver}
          onDrop={(e) => onDrop(e, "inProgress")}
        >
          <div className="card_header">
            <strong className="card_title">In Progress</strong>
            <span className="count">Count: ({filteredInProgress.length})</span>
            <button
              onClick={() => openAddTask("inProgress")}
              className="add_button"
            >
              + Add
            </button>
          </div>
          <div>{renderTaskFiltered(filteredInProgress, "inProgress")}</div>
        </div>

        <div
          className="card_3"
          onDragOver={onDragOver}
          onDrop={(e) => onDrop(e, "done")}
        >
          <div className="card_header">
            <strong className="card_title">Done</strong>
            <span className="count">Count: ({filteredDone.length})</span>
            <button
              onClick={() => openAddTask("done")}
              className="add_button"
            >
              + Add
            </button>
          </div>
          <div>{renderTaskFiltered(filteredDone, "done")}</div>
        </div>
      </div>
      
      {showAddTask && (
          <TaskModal
            editTaskInfo={editTaskInfo}
            title={title}
            description={description}
            deadline={deadline}
            priority={priority}
            setTitle={setTitle}
            setDescription={setDescription}
            setDeadline={setDeadline}
            setPriority={setPriority}
            setShowAddTask={setShowAddTask}
            setEditTaskInfo={setEditTaskInfo}
            addTask={addTask}
          />
        )}
    </>
  );
}

export default Card;
