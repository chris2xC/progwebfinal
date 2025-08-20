import React, { useState, useEffect } from 'react';
import { loginUser, registerUser, getCurrentUser, logoutUser } from '../firebase/config';

const TestAuth = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    firstName: '',
    lastName: ''
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) setUser(currentUser);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await loginUser(formData.username, formData.password);
    if (success) {
      setUser(getCurrentUser());
      alert('Login successful!');
    } else {
      alert('Login failed!');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const userId = await registerUser(formData);
    if (userId) {
      alert('Registration successful! Please login.');
    } else {
      alert('Registration failed!');
    }
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <div>
      {user ? (
        <div>
          <h2>Welcome, {user.username}!</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <h2>Login/Register Test</h2>
          <form>
            <input
              type="text"
              placeholder="Username"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <input
              type="text"
              placeholder="First Name"
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            />
            <input
              type="text"
              placeholder="Last Name"
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            />
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleRegister}>Register</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TestAuth;
