import React from "react";

function TaskModal({
  editTaskInfo,
  title,
  description,
  deadline,
  priority,
  setTitle,
  setDescription,
  setDeadline,
  setPriority,
  setShowAddTask,
  setEditTaskInfo,
  addTask
}) {
  return (
    <div className="modal_overlay">
      <div className="add_task_modal">
        <h3>{editTaskInfo ? "Edit Task" : "Add Task"}</h3>
        <form onSubmit={addTask}>
          <label>Title</label><br />
          <input
            className="task_input"
            type="text"
            title="Enter a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          /><br />

          <label>Description</label><br />
          <textarea
            className="task_textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea><br />

          <label>Deadline</label><br />
          <input
            className="task_input"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          /><br />

          <label>Priority</label><br />
          <select
            className="task_select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select><br /><br />

          <button
            type="button"
            className="modal_cancel_button"
            onClick={() => {
              setShowAddTask(false);
              setEditTaskInfo(null);
            }}
          >
            Cancel
          </button>
          <button type="submit" className="modal_submit_button">
            {editTaskInfo ? "Save" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
