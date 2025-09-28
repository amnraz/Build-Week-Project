import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={{ padding: '10px', backgroundColor: '#222', color: '#fff' }}>
      <Link to="/" style={{ color: '#fff', marginRight: '15px', textDecoration: 'none' }}>
        Crime Tracker
      </Link>
      {token ? (
        <>
          <Link to="/dashboard" style={{ color: '#fff', marginRight: '15px', textDecoration: 'none' }}>
            Dashboard
          </Link>
          <Link to="/report" style={{ color: '#fff', marginRight: '15px', textDecoration: 'none' }}>
            Report Crime
          </Link>
          <button onClick={handleLogout} style={{ cursor: 'pointer' }}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: '#fff', marginRight: '15px', textDecoration: 'none' }}>
            Login
          </Link>
          <Link to="/register" style={{ color: '#fff', textDecoration: 'none' }}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
