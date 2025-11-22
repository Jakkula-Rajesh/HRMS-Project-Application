import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  async function load() {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load employees');
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      setEmployees(employees.filter(e => e.id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Employees</h2>
      <EmployeeForm onCreated={(emp) => setEmployees(prev => [emp, ...prev])} />
      <ul>
        {employees.map(e => (
          <li key={e.id}>
            {e.first_name} {e.last_name} ({e.email})
            <button onClick={() => remove(e.id)} style={{ marginLeft: 8 }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
