import React, { useState, useEffect } from 'react';

const TaskForm = ({ onAdd, onUpdate, editingTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const task = { title, description };
    editingTask
      ? onUpdate({ ...editingTask, ...task })
      : onAdd({ ...task });

    setTitle('');
    setDescription('');
  };

  return (
    <form className="row g-3 mb-4" onSubmit={handleSubmit}>
      <div className="col-6">
        <input
          type="text"
          className="form-control"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="col-6">
        <input
          type="text"
          className="form-control"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="col-2 offset-5">
        <button type="submit" className="btn btn-primary w-75">
          {editingTask ? 'Update' : 'Add Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;