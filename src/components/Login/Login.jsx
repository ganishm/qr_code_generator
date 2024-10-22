import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // Add loading state
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login - QR Code Scanner Provider";
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading

    try {
      const response = await axios.post('http://localhost:5000/login', {
        username,
        password,
      });

      console.log('Login successful:', response.data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', username);
      navigate('/dashboard');
    } catch (error) {
      setError('Login failed: ' + (error.response?.data?.message || error.message));
      console.error('Login failed:', error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="login-container">
      {loading && (
        <div className="loading-popup">
          <div className="loader"></div>
          <p>Loading, please wait...</p>
        </div>
      )}
      <div className="login-image-container">
        <img 
          src="./images/qrcodelogin.png" 
          alt="QR Code Scanner" 
          className="login-image"
        />
      </div>
      <div className="login-form-container">
        <div className="login-box">
          <h2>Welcome Back</h2>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
              className="input-field"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="input-field"
            />
            <button type="submit" className="login-button">Login</button>
          </form>

          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Login;
