import React from 'react';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Bienvenido, {user?.nombre}</h1>
      <p>Este es contenido protegido del sistema.</p>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
}

export default Dashboard;