import React from 'react';

const TaskCard = ({ onDelete, onEdit, task }) => {
  return (
    <article className="task-card">
      <div>
        <div className="task-card-header">
          <h3>{task.title}</h3>
          <span className={`badge ${task.status}`}>{task.status}</span>
        </div>
        <p>{task.description || 'No description'}</p>
        <div className="task-meta">
          <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="button secondary" onClick={() => onEdit(task)} type="button">
          Edit
        </button>
        <button className="button danger" onClick={() => onDelete(task._id)} type="button">
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
