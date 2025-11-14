import React, { useState } from 'react';
import './StylesPrincipalHome.css';

import BibliotecaJuegos from './FuncionesHome/Vistas/BibliotecaJuegos';  
import EstadisticasPersonales from './FuncionesHome/vistas/EstadisticasPersonales';
import FormularioJuego from './FuncionesHome/Vistas/FormularioJuego';
import ListaReseñas from './FuncionesHome/vistas/VistaReseñas';
import FormularioReseña from './FuncionesHome/vistas/FormularioReseña';
import VistaJuegoDetallado from './FuncionesHome/vistas/VistaJuegoDetallado';


function PrincipalHome({ onLogout }) {
    const [vistaActual, setVistaActual] = useState('biblioteca'); 
    const [juegoSeleccionado, setJuegoSeleccionado] = useState(null); 

    const handleLogout = () => {
        onLogout(); 
    };

    const cambiarVista = (nuevaVista, datosJuego = null) => {
        setVistaActual(nuevaVista);
        setJuegoSeleccionado(datosJuego); 
    };

    const renderVista = () => {
        switch (vistaActual) {
            case 'biblioteca':
        return <BibliotecaJuegos cambiarVista={cambiarVista} />;
            case 'estadisticas':
        return <EstadisticasPersonales />;
            case 'agregarJuego':
        return <FormularioJuego />;
            case 'reseñas':
        return <ListaReseñas />;
            case 'escribirReseña':
        return <FormularioReseña />;
        case 'detallesJuego': 
            return <VistaJuegoDetallado 
                juego={juegoSeleccionado} 
                cambiarVista={cambiarVista} 
            />;
        default:
        return <BibliotecaJuegos cambiarVista={cambiarVista} />;
    }
};

  return (
        <div className="home-container">
        <header className="home-header">
            <h1>🎮 GameTracker </h1>
            <button onClick={handleLogout} className="logout-button">
            Salir
            </button>
        </header>
        
        <div className="main-content-wrapper">
            
            <nav className="sidebar">
            <h4 style={{ color: '#aaa', padding: '15px 5px', margin: '10px 0 0' }}>Acciones</h4>
            <button 
                className={`nav-button ${vistaActual === 'biblioteca' || vistaActual === 'detallesJuego' ? 'active' : ''}`}
                onClick={() => cambiarVista('biblioteca')} 
            >
                📚 Biblioteca
            </button>
            
            <button 
                className={`nav-button ${vistaActual === 'estadisticas' ? 'active' : ''}`}
                onClick={() => cambiarVista('estadisticas')}
            >
                👽 Yo
            </button>
            
            </nav>
            
            <main className="main-view">
            {renderVista()}
            </main>
        </div>
        
        <footer className="home-footer">
            <p>&copy; {new Date().getFullYear()} GameTracker IA</p>
            
        </footer>
        </div>
    );
}

export default PrincipalHome;
