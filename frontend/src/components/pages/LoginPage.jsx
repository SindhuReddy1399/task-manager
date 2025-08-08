import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../utils/AuthProvider';
import Navbar from '../Navbar';
import { tasksAxiosLogin } from '../../utils/TaskManagerEndPoints';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const { login, isLoggedIn,logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please enter valid email and password');
      return;
    }

    try {
      const response = await tasksAxiosLogin.post('/api/auth/signin', {
        username: form.email,
        password: form.password,
      });

      console.log(response)

      const { token,username } = response.data;
      login(token,username);
      navigate('/task');
    } catch (err) {
            console.log(err+"====")

      setError(err.response?.data || 'Login failed. Please try again.');
    }
  };

  const handleLogout = () => {
    const { logout } = useContext(AuthContext);
    logout();
    navigate('/login');
  };

   useEffect(() => {
    logout();
  }, []);

  return (
    <div className="min-vh-100 d-flex flex-column justify-content-center bg-light pt-5">
      <Navbar loggedIn={isLoggedIn} onLogout={handleLogout} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card p-4 text-center">
              <h2 className="mb-3 text-dark">Sign in to your account</h2>
              <p className="mb-4 text-muted" style={{ fontSize: '14px' }}>
                to add your task 😄
              </p>
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-start">
                  <label className="form-label">Email address</label>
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
                <div className="mb-3 text-start">
                  <label className="form-label">Password</label>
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
                <div className="mb-3 form-check text-start">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="rememberMe"
                  />
                  <label className="form-check-label" htmlFor="rememberMe">
                    Remember me
                  </label>
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                  Sign in
                </button>
                <p className="text-muted" style={{ fontSize: '12px' }}>
                  New here?{' '}
                  <a href="/register" className="text-primary text-decoration-none">
                    Register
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

export default LoginPage;