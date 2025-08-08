import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar'
import TaskPage from './components/TaskPage'
import { Route, Routes } from 'react-router-dom'
import AboutPage from './components/pages/AboutPage'
import HomePage from './components/pages/HomePage'
import RegisterPage from './components/pages/RegisterPage'
import LoginPage from './components/pages/LoginPage';
import TaskListView from './components/TaskListView';

function App() {

  return (
    <>
      <div className="container-fluid m-0 p-0">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/task" element={<TaskPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/taskListView" element={<TaskListView /> } />
      </Routes>
    </div>
    </>
  )
}

export default App
