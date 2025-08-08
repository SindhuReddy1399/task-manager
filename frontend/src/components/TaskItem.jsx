import React from 'react';

const TaskItem = ({ task, onDelete, onEdit, onToggleComplete }) => {
  return (
    <tr className={task.completed ? 'table-success' : ''}>
      <td>{task.title}</td>
      <td>{task.description || '-'}</td>
      <td>
        <input
          type="checkbox"
          className="form-check-input"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
        />
      </td>
      <td>
         <button className="btn btn-info btn-sm" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm ms-3" onClick={() => onDelete(task.id)}>
          Delete
        </button>
        
        
      </td>
    </tr>
  );
};

export default TaskItem;