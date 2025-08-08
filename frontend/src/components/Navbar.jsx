import React from 'react';

const Navbar = ({ loggedIn, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top" style={{ backgroundColor: '#800080' }}>
      <div className="container-fluid">
        <a className="navbar-brand text-white" href="#" style={{ fontSize: '24px', fontWeight: 'bold' }}>TODO APP</a>
        <div className="d-flex gap-3">
          <a className="nav-link text-white" href="/task">Task Manager</a>
          {loggedIn ? (
            <a className="nav-link text-white" href="#" onClick={onLogout}>Logout</a>
          ) : (
            <a className="nav-link text-white" href="/login">Login</a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;