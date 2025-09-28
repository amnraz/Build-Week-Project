import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      <h1>Welcome to the Crime Reporting and Tracking System</h1>
      <p>
        This platform enables citizens to securely report crimes, submit witness statements, 
        and track the progress of reported cases. We aim to promote transparency, safety, 
        and quick response through public engagement.
      </p>

      <div style={{ marginTop: '20px' }}>
        <Link to="/report">
          <button>Report a Crime</button>
        </Link>{' '}
        <Link to="/dashboard">
          <button>View Your Cases</button>
        </Link>{' '}
        <Link to="/stats">
          <button>Crime Statistics</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
