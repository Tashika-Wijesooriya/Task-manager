import React from "react";

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => (
  <div className={`task-item ${task.completed ? "completed" : ""}`}>
    <div>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
    </div>
    <div className="actions">
      <button onClick={() => onToggle(task)}>
        {task.completed ? "Undo" : "Complete"}
      </button>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  </div>
);

export default TaskItem;
