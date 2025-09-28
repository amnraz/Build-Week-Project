import React, { useEffect, useState } from 'react';
import { getUserCases } from '../services/api';
import CrimeCard from '../components/CrimeCard';

function Dashboard() {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    getUserCases()
      .then(res => setCases(res.data))
      .catch(() => alert('Failed to fetch cases'));
  }, []);

  return (
    <div className="container">
      <h2>Your Reported Cases</h2>
      {cases.length === 0 ? (
        <p>No cases reported yet.</p>
      ) : (
        cases.map(c => <CrimeCard key={c._id} crime={c} />)
      )}
    </div>
  );
}

export default Dashboard;
