import React, { useState } from 'react';
import api from '../services/api';

export default function EmployeeForm({ onCreated }) {
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [email, setEmail] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/employees', { first_name, last_name, email });
      setFirstName(''); setLastName(''); setEmail('');
      if (onCreated) onCreated(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to create employee');
    }
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <input placeholder="First name" value={first_name} onChange={e => setFirstName(e.target.value)} />
      <input placeholder="Last name" value={last_name} onChange={e => setLastName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Add Employee</button>
    </form>
  );
}
