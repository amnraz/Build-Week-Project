import React, { useState } from 'react';

function WitnessForm() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    statement: '',
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    alert('Witness statement submitted');
    setFormData({ name: '', contact: '', statement: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Witness Statement</h2>
      <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      <input type="text" name="contact" placeholder="Contact Info" value={formData.contact} onChange={handleChange} required />
      <textarea name="statement" placeholder="Your Statement" value={formData.statement} onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default WitnessForm;
