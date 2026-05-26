import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Painel Administrativo</h1>
      <p style={{ color: '#a0a0b0', marginTop: '1rem' }}>Esta tela será implementada na Etapa 3.</p>
    </div>
  );
};
