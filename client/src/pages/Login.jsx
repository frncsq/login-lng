import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [protectedMsg, setProtectedMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login', formData);
      localStorage.setItem('token', res.data.token);

      // Fetch protected data to show in our elegant success state
      const prot = await api.get('/protected');
      setProtectedMsg(prot.data.message);
      setIsLoggedIn(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials');
    }
  };

  if (isLoggedIn) {
    return (
      <div className="premium-success-container animate-fade-in">
        <div className="glass-card">
          <div className="crown-icon">👑</div>
          <h1 className="premium-title">Access Granted</h1>
          <p className="premium-subtitle">You have unlocked the high-fidelity secure portal.</p>

          <div className="luxury-divider"></div>

          <div className="animated-status">
            <span className="shimmer-text">Encrypted Session Active</span>
          </div>

          <div className="protected-reveal">
            <span className="label">SECURE MESSAGE</span>
            <p className="actual-msg">{protectedMsg}</p>
          </div>

          <button
            onClick={() => { localStorage.removeItem('token'); window.location.reload(); }}
            className="premium-logout-btn"
          >
            LOGOUT DONG
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2>Sign In</h2>
        <p>Access your professional account</p>
      </div>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="auth-btn">Authorize Access</button>
      </form>
      <p className="footer-link">Don't have an account? <Link to="/register">Register here</Link></p>
    </div>
  );
};

export default Login;
