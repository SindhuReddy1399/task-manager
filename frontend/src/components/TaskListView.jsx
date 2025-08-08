import React, { useEffect, useState } from 'react'
import { useTasksAxios } from '../utils/TaskManagerEndPoints';

export default function TaskListView() {

      const [error, setError] = useState(null);
    const [tasks, setTasks] = useState([]);
      
      const tasksAxios = useTasksAxios();
    
      const fetchTasks = async () => {
      try {
        const response = await tasksAxios.get('/api/tasks');
        setTasks(response.data);
      } catch (err) {
        setError(err.response?.data || 'Failed to fetch tasks');
      }
    };

     useEffect(() => {
       
    
        fetchTasks();
      }, []);
if (tasks.length === 0) return <p className="text-center text-muted py-5 mt-5">No tasks added yet.</p>;
  return (
    <>
    <div className='container'>
    <h2 className="text-center mb-4 ">Task List</h2>
   <div className="table-responsive mt-5">
      <table className="table table-bordered">
        <thead className="table-primary">
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
           
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
           <tr>
            <td>{task.title}</td>
            <td>{task.description}</td>
            <td>{task.status?'Completed':'Not Completed'}</td>
           </tr>
          ))}
        </tbody>
      </table>
       {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
    </div>
    </div>
    </>
  )
}
