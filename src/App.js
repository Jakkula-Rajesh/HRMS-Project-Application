import React from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Employees from './pages/Employees';
import Teams from './pages/Teams';
import Logs from './pages/Logs';
import api from './services/api';

function App() {
  function logout() {
    api.setToken(null);
    window.location.href = '/';
  }

  return (
    <div className="App">
      <nav style={{ padding: 12, borderBottom: '1px solid #ccc' }}>
        <Link to="/employees" style={{ marginRight: 8 }}>Employees</Link>
        <Link to="/teams" style={{ marginRight: 8 }}>Teams</Link>
        <Link to="/">Login</Link>
        <Link to="/logs" style={{ marginLeft: 8 }}>Logs</Link>
        <button onClick={logout} style={{ marginLeft: 12 }}>Logout</button>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<RegisterOrg />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/logs" element={<Logs />} />
      </Routes>
    </div>
  );
}

export default App;
