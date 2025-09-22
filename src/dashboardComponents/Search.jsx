import React from 'react';

function Search({ 
  openAddTask, 
  searchTerm, setSearchTerm, 
  statusFilter, setStatusFilter, 
  priorityFilter, setPriorityFilter, 
  dueDateFilter, setDueDateFilter 
}) {
  return (
    <div className='toolbar_card'>
      <input 
        type="text" 
        placeholder="Search tasks..." 
        className='search_input' 
        value={searchTerm} 
        onChange={e => setSearchTerm(e.target.value.toLowerCase())} 
      />
      <select 
        className="status_selector" 
        value={statusFilter} 
        onChange={e => setStatusFilter(e.target.value)} 
      >
        <option value="all">All Statuses</option>
        <option value="todo">To Do</option>
        <option value="inProgress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <select 
        className="priority_selector" 
        value={priorityFilter} 
        onChange={e => setPriorityFilter(e.target.value)} 
      >
        <option value="all">All Priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select 
        className="due_date_selector" 
        value={dueDateFilter} 
        onChange={e => setDueDateFilter(e.target.value)} 
      >
        <option value="all">Any Due Date</option>
        <option value="today">Today</option>
        <option value="week">This Week</option>
        <option value="month">This Month</option>
      </select>
      <button onClick={() => openAddTask('todo')} className="add_task_button">+ Add Task</button>
    </div>
  );
}

export default Search;
