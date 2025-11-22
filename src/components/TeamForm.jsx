import React, { useState } from 'react';
import api from '../services/api';

export default function TeamForm({ onCreated }) {
  const [name, setName] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/teams', { name });
      setName('');
      if (onCreated) onCreated(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to create team');
    }
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <input placeholder="Team name" value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">Add Team</button>
    </form>
  );
}
