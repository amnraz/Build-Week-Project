import React, { useEffect, useState } from 'react';
import { getCrimeStats } from '../services/api';

function CrimeStats() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    getCrimeStats()
      .then(res => setStats(res.data))
      .catch(() => alert('Failed to fetch crime statistics'));
  }, []);

  return (
    <div className="container">
      <h2>Community Crime Statistics</h2>
      {stats.length === 0 ? (
        <p>No statistics available.</p>
      ) : (
        <ul>
          {stats.map((stat, i) => (
            <li key={i}>
              {stat.type}: {stat.count}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CrimeStats;
