import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDelete, onEdit, onToggleComplete }) => {
  if (tasks.length === 0) return <p className="text-center text-muted">No tasks added yet.</p>;

  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead className="table-primary">
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggleComplete={onToggleComplete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;