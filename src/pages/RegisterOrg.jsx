import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function RegisterOrg() {
  const [orgName, setOrgName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { orgName, adminName, email, password });
      api.setToken(res.data.token);
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed');
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Create Organisation</h2>
      <form onSubmit={submit}>
        <div>
          <label>Organisation Name</label>
          <input value={orgName} onChange={e => setOrgName(e.target.value)} />
        </div>
        <div>
          <label>Admin Name</label>
          <input value={adminName} onChange={e => setAdminName(e.target.value)} />
        </div>
        <div>
          <label>Admin Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Create Organisation</button>
      </form>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
}
