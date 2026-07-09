import React from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'productos', label: 'Productos' },
];

const MainLayout = ({ children, user, activePage, onNavigate, onLogout }) => (
  <div className="app-shell">
    <aside className="sidebar">
      <div className="brand">
        <strong>Farmacia Sistema</strong>
        <span>Operacion</span>
      </div>

      <nav className="nav-list">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={item.id === activePage ? 'active' : ''}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>

    <div className="main-area">
      <header className="topbar">
        <div>
          <span className="muted">Usuario</span>
          <strong>{user?.nombre || user?.name || 'Administrador'}</strong>
        </div>
        <button className="secondary-button" type="button" onClick={onLogout}>
          Salir
        </button>
      </header>

      <main className="content">{children}</main>
    </div>
  </div>
);

export default MainLayout;
