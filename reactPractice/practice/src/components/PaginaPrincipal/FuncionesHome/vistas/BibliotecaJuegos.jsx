import React, { useState, useEffect } from 'react';
import TarjetaJuego from '../juegos/TarjetaJuego'; 
import Modal from '../juegos/modal'; 
import FormularioJuego from './FormularioJuego'; 
import { getGames } from '../firebaseUtils'; 
import './BibliotecaJuegos.css';

function BibliotecaJuegos({ cambiarVista }) { 
  const [games, setGames] = useState([]); 
  const [filteredGames, setFilteredGames] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [searchTerm, setSearchTerm] = useState(""); 
  
  const fetchGames = async () => {
    try {
      setLoading(true);
      const data = await getGames();
      setGames(data);
      setFilteredGames(data);
      setError(null);
    } catch (err) {
      console.error("Error al cargar juegos:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredGames(games); 
    } else {
      const filtered = games.filter((game) =>
        game.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredGames(filtered);
    }
  }, [searchTerm, games]);

  if (loading) {
    return <div className="vista-biblioteca"><h2>Cargando biblioteca...</h2></div>;
  }

  if (error) {
    return <div className="vista-biblioteca"><h2 style={{ color: 'red' }}>Error al cargar: {error}</h2></div>;
  }

  return (
    <div className="vista-biblioteca">
      <div className="biblioteca-header-tools">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar Juego por nombre..."
            className="search-input"
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          <button
            className="search-button"
            onClick={() => setSearchTerm(searchTerm.trim())} 
          >
            🔍
          </button>
        </div>

        <button
          className="add-button"
          onClick={() => setIsModalOpen(true)}
        >
          ➕ Agregar Juego
        </button>
      </div>

      <h2>Tu Biblioteca.</h2>

      <div className="juegos-grid-container">
        <div className="juegos-grid">
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <TarjetaJuego
                key={game.id}
                gameData={game}
                cambiarVista={cambiarVista}
              />
            ))
          ) : (
            <p>No se encontraron juegos con ese nombre 😔</p>
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Agregar Nuevo Juego a la Colección"
      >
        <FormularioJuego
          setVistaActual={() => {
            setIsModalOpen(false);
            fetchGames(); 
          }}
          mode="add"
        />
      </Modal>
    </div>
  );
}

export default BibliotecaJuegos;
