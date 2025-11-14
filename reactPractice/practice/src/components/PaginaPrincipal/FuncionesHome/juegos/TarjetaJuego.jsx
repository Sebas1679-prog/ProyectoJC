import React from 'react';

function TarjetaJuego({ gameData, cambiarVista }) { 
    
    const { name, portadaUrl, status } = gameData; 

    const handleCardClick = () => {
        cambiarVista('detallesJuego', gameData);
    };

    return (
        <div 
            className="tarjeta-juego" 
            onClick={handleCardClick} 
            style={{ 
                backgroundImage: `url(${portadaUrl})` 
            }}
        >
            <div className="card-overlay">
                <p className="game-title">{name}</p>
                <span className="game-status">{status} {status === 'Completado' ? '✅' : '⏳'}</span>
            </div>
        </div>
    );
}

export default TarjetaJuego;