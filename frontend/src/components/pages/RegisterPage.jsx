import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar';
import { tasksAxiosLogin } from '../../utils/TaskManagerEndPoints';
import { AuthContext } from '../../utils/AuthProvider'; // Updated import path


const RegisterPage = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();
    const { login, isLoggedIn,logout } = useContext(AuthContext);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.password) {
      setError('Please fill all required fields');
      return;
    }

    try {
      const response = await tasksAxiosLogin.post('/api/auth/signup', {
        username: form.email,
        password: form.password,
      });

      const { token,username } = response.data;
      login(token,username);
      navigate("/task")
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
    }
  };

  const handleLogout = () => {
    const { logout } = useContext(AuthContext);
    logout();
    navigate('/login');
  };

  useEffect(() => {
    if (successMessage) {
      // Redirect to login page after 2 seconds
      const timer = setTimeout(() => {
        navigate('/login');
      }, 2000);
      // Cleanup timer on component unmount
      return () => clearTimeout(timer);
    }
  }, [successMessage, navigate]);
   useEffect(() => {
      logout();
    }, [logout]);

  return (
    <div className="min-vh-100 d-flex flex-column justify-content-center bg-light pt-5">
      <Navbar loggedIn={isLoggedIn} onLogout={handleLogout} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card p-4 text-center">
              <h2 className="mb-3 text-dark">Sign up</h2>
              <p className="mb-4 text-muted" style={{ fontSize: '14px' }}>
                to make your time productive 😄
              </p>
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              {successMessage && (
                <div className="alert alert-success" role="alert">
                  {successMessage}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-3 d-flex gap-3">
                  <div className="w-50">
                    <label className="form-label text-start d-block">
                      First Name <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="w-50">
                    <label className="form-label text-start d-block">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label text-start d-block">
                    Email address <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-start d-block">
                    Password <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
                <button type="button" onClick={handleSubmit} className="btn btn-primary w-100 mb-3">
                  Sign up
                </button>
                <p className="text-muted" style={{ fontSize: '12px' }}>
                  Already a user?{' '}
                  <a href="/login" className="text-primary text-decoration-none">
                    Login
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;