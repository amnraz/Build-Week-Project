import React from 'react';
import { Link } from 'react-router-dom';

function CrimeCard({ crime }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '15px',
      marginBottom: '10px',
      borderRadius: '5px',
    }}>
      <h3>{crime.type}</h3>
      <p><strong>Date:</strong> {new Date(crime.date).toLocaleDateString()}</p>
      <p><strong>Location:</strong> {crime.location}</p>
      <p>{crime.description.length > 100 ? crime.description.substring(0, 100) + '...' : crime.description}</p>
      <Link to={`/case/${crime._id}`}>View Details</Link>
    </div>
  );
}

export default CrimeCard;
