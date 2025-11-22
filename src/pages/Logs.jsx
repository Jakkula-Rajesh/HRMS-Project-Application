import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/logs');
      setLogs(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load logs. Are you authenticated?');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Audit Logs</h2>
      {loading && <div>Loading...</div>}
      {!loading && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Time</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>User</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Action</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(l => (
              <tr key={l.id}>
                <td style={{ padding: '8px 4px', verticalAlign: 'top' }}>{new Date(l.created_at).toLocaleString()}</td>
                <td style={{ padding: '8px 4px', verticalAlign: 'top' }}>{l.user_id}</td>
                <td style={{ padding: '8px 4px', verticalAlign: 'top' }}>{l.action}</td>
                <td style={{ padding: '8px 4px', verticalAlign: 'top' }}><pre style={{ margin: 0 }}>{JSON.stringify(l.meta || {}, null, 2)}</pre></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
