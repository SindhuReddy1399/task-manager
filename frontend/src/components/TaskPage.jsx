import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import Navbar from './Navbar';
import { AuthContext } from '../utils/AuthProvider';
import { useTasksAxios } from '../utils/TaskManagerEndPoints';

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState(null);
  const { isLoggedIn } = useContext(AuthContext);
  const tasksAxios = useTasksAxios();
  const navigate = useNavigate();

  const fetchTasks = async () => {
      try {
        const response = await tasksAxios.get('/api/tasks');
        setTasks(response.data);
      } catch (err) {
        setError(err.response?.data || 'Failed to fetch tasks');
      }
    };

     const fetchTasksList =  () => {
     
        navigate("/taskListView")
     
    };
  // Fetch tasks on mount
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    

    fetchTasks();
  }, [isLoggedIn, navigate, tasksAxios]);

  const addTask = async (task) => {
    try {
      const response = await tasksAxios.post('/api/tasks/addTask', {
        title: task.title,
        description: task.description,
        completed: false,
      });
      setTasks([...tasks, response.data]);
    } catch (err) {
      setError(err.response?.data || 'Failed to add task');
    }
  };

  const updateTask = async (updatedTask) => {
    try {
      const response = await tasksAxios.put(`/api/tasks/${updatedTask.id}`, {
        title: updatedTask.title,
        description: updatedTask.description,
        completed: updatedTask.completed,
      });
      setTasks(tasks.map((task) => (task.id === updatedTask.id ? response.data : task)));
      setEditingTask(null);
    } catch (err) {
      setError(err.response?.data || 'Failed to update task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await tasksAxios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      setError(err.response?.data || 'Failed to delete task');
    }
  };

  const toggleComplete = async (id) => {
    try {
      const response = await tasksAxios.put(`/api/tasks/${id}/toggle`);
      setTasks(tasks.map((task) => (task.id === id ? response.data : task)));
    } catch (err) {
      setError(err.response?.data || 'Failed to toggle task completion');
    }
  };

  const startEdit = (task) => {
    setEditingTask(task);
  };

  return (
    <div className="min-vh-80">
      <Navbar loggedIn={isLoggedIn} onLogout={() => navigate('/login')} />
      <div className="container py-5 mt-5">

        <h2 className="text-center mb-4 ">Task Manager</h2>
        <div className='row'>
          <div className='offset-11 col-1 p-0'>
            <button className="btn btn-success mb-3" onClick={fetchTasksList}>
              View Tasks
            </button></div>
        </div>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <TaskForm onAdd={addTask} onUpdate={updateTask} editingTask={editingTask} />
        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onEdit={startEdit}
          onToggleComplete={toggleComplete}
        />
      </div>
    </div>
  );
};

export default TaskPage;