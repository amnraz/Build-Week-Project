import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCaseDetails } from '../services/api';

function CaseDetails() {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    getCaseDetails(id)
      .then(res => setCaseData(res.data))
      .catch(() => alert('Failed to fetch case details'));
  }, [id]);

  if (!caseData) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Case Details</h2>
      <p><strong>Type:</strong> {caseData.type}</p>
      <p><strong>Description:</strong> {caseData.description}</p>
      <p><strong>Date:</strong> {new Date(caseData.date).toLocaleDateString()}</p>
      <p><strong>Location:</strong> {caseData.location}</p>
      <p><strong>Status:</strong> {caseData.status}</p>

      <h3>Lawyer Comments</h3>
      {caseData.lawyerComments && caseData.lawyerComments.length > 0 ? (
        caseData.lawyerComments.map((c, i) => (
          <p key={i}><strong>{c.lawyer}:</strong> {c.comment}</p>
        ))
      ) : (
        <p>No comments yet.</p>
      )}

      <h3>Hearing Records</h3>
      {caseData.hearingRecords && caseData.hearingRecords.length > 0 ? (
        caseData.hearingRecords.map((h, i) => (
          <p key={i}><strong>{new Date(h.date).toLocaleDateString()}:</strong> {h.details}</p>
        ))
      ) : (
        <p>No hearings recorded yet.</p>
      )}
    </div>
  );
}

export default CaseDetails;
