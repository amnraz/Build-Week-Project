import React, { useEffect, useState } from 'react';
import { getVerdicts } from '../services/api';

function Verdicts() {
  const [verdicts, setVerdicts] = useState([]);

  useEffect(() => {
    getVerdicts()
      .then(res => setVerdicts(res.data))
      .catch(() => alert('Failed to fetch verdicts'));
  }, []);

  return (
    <div className="container">
      <h2>Judicial Verdicts</h2>
      {verdicts.length === 0 ? (
        <p>No verdicts available.</p>
      ) : (
        verdicts.map((v, i) => (
          <div key={i} style={{ marginBottom: '20px' }}>
            <h4>Case: {v.caseId}</h4>
            <p><strong>Verdict:</strong> {v.verdict}</p>
            <p><strong>Reason:</strong> {v.reasoning}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Verdicts;
