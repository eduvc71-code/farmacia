import React from 'react';
import MainLayout from '../components/layout/MainLayout';

const Dashboard = ({ user, activePage, onNavigate, onLogout }) => (
  <MainLayout user={user} activePage={activePage} onNavigate={onNavigate} onLogout={onLogout}>
    <div className="page-heading">
      <div>
        <p className="eyebrow">Resumen</p>
        <h1>Panel principal</h1>
      </div>
    </div>

    <section className="metrics-grid">
      <article className="metric-card">
        <span>Productos activos</span>
        <strong>API conectada</strong>
      </article>
      <article className="metric-card">
        <span>Inventario</span>
        <strong>Listo para operar</strong>
      </article>
      <article className="metric-card">
        <span>Sesion</span>
        <strong>{user?.nombre || user?.name || 'Usuario'}</strong>
      </article>
    </section>
  </MainLayout>
);

export default Dashboard;
