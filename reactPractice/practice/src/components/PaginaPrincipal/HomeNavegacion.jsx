import React from 'react';

function HomeNavegacion({ vistaActual, setVistaActual }) {
  const navItems = [
    { key: 'biblioteca', label: 'Mi Colección', icon: '📚' },
    { key: 'estadisticas', label: 'Estadísticas Personales', icon: '📊' },
    { key: 'chat', label: 'Chat (Próximamente)', icon: '💬' }, 
  ];

  return (
    <nav className="sidebar">
      <h4 className="sidebar-title">Vistas Principales</h4>
      {navItems.map(item => (
        <button 
          key={item.key}
          className={`nav-button ${vistaActual === item.key ? 'active' : ''}`}
          onClick={() => setVistaActual(item.key)}
        >
          {item.icon} 
          <span>{item.label}</span> 
        </button>
      ))}

      <h4 className="sidebar-title">Modos</h4>
      <button 
          className="nav-button" 
          onClick={() => alert("Cambiar modo oscuro!")} 
        >
          🌙 
          <span>Modo Oscuro/Claro</span> 
        </button>
    </nav>
  );
}

export default HomeNavegacion;