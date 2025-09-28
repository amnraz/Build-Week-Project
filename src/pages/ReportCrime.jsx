import React, { useState } from 'react';
import { reportCrime } from '../services/api';

function ReportCrime() {
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    date: '',
    location: '',
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await reportCrime(formData);
      alert('Crime reported successfully');
      setFormData({ type: '', description: '', date: '', location: '' });
    } catch (err) {
      alert('Failed to report crime');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Report a Crime</h2>
      <input type="text" name="type" placeholder="Crime Type" value={formData.type} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
      <input type="date" name="date" value={formData.date} onChange={handleChange} required />
      <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default ReportCrime;
