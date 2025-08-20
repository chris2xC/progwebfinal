import React, { useState, useEffect } from 'react';
import { getCurrentUser, logoutUser } from './firebase/config';
import SignUp from './components/Auth/SignUp';
import Login from './components/Auth/Login';
import PostList from './components/Posts/PostList';
import CreatePost from './components/Posts/CreatePost';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>CHRISBOOK</h1>
      </header>
      {!user ? (
        <div className="auth-container">
          <div>
            <h2>Login</h2>
            <Login setUser={setUser} />
          </div>
          <div>
            <h2>Sign Up</h2>
            <SignUp />
          </div>
        </div>
      ) : (
        <div className="user-section">
          <p>Welcome, {user.username}!</p>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
          <CreatePost user={user} />
        </div>
      )}
      <div className="post-list">
        <PostList />
      </div>
    </div>
  );
}

export default App;
