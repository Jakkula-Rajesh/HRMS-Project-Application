import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TeamForm from '../components/TeamForm';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  async function load() {
    try {
      const [tRes, eRes] = await Promise.all([api.get('/teams'), api.get('/employees')]);
      setTeams(tRes.data);
      setEmployees(eRes.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load data');
    }
  }

  useEffect(() => { load(); }, []);

  async function assign() {
    if (!selectedTeam || !selectedEmployee) return alert('Select both');
    try {
      await api.post(`/teams/${selectedTeam}/assign`, { employeeId: selectedEmployee });
      alert('Assigned');
      load();
    } catch (err) {
      console.error(err);
      alert('Assign failed');
    }
  }

  async function unassign(teamId, employeeId) {
    try {
      await api.post(`/teams/${teamId}/unassign`, { employeeId });
      load();
    } catch (err) {
      console.error(err);
      alert('Unassign failed');
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Teams</h2>
      <TeamForm onCreated={(t) => setTeams(prev => [t, ...prev])} />

      <div style={{ marginTop: 12 }}>
        <select onChange={e => setSelectedTeam(e.target.value)} value={selectedTeam || ''}>
          <option value="">Select team...</option>
          {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select onChange={e => setSelectedEmployee(e.target.value)} value={selectedEmployee || ''}>
          <option value="">Select employee...</option>
          {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>)}
        </select>
        <button onClick={assign}>Assign</button>
      </div>

      <h3 style={{ marginTop: 16 }}>Team List</h3>
      <ul>
        {teams.map(team => (
          <li key={team.id}>
            <strong>{team.name}</strong>
            <div>
              Members: {(team.Employees || []).map(emp => (
                <div key={emp.id} style={{ display: 'inline-block', marginRight: 8 }}>
                  {emp.first_name} {emp.last_name}
                  <button onClick={() => unassign(team.id, emp.id)} style={{ marginLeft: 4 }}>x</button>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
