import React, { useState } from 'react';
import { uploadGameImage, saveGameData } from '../firebaseUtils'; 
import './FormularioJuego.css';

function FormularioJuego({ setVistaActual, mode }) {
  const [nombreJuego, setNombreJuego] = useState('');
  const [reseñaRapida, setReseñaRapida] = useState('');
  const [enlaceDescarga, setEnlaceDescarga] = useState('');
  
  const [imageFile, setImageFile] = useState(null); 
  const [imagenPreviewUrl, setImagenPreviewUrl] = useState(''); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagenPreviewUrl(URL.createObjectURL(file)); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!nombreJuego || !imageFile) {
        setError("El nombre del juego y la imagen son obligatorios.");
        return; 
    }

    setLoading(true);
    setError(null);
    const userId = "usuario_prueba_123"; 

    try {
        // 1. Subir la imagen a Storage
        const portadaUrl = await uploadGameImage(imageFile, userId); 
        
        // 2. Preparar datos y guardar en Firestore
        const gameData = {
            name: nombreJuego,
            description: reseñaRapida,
            downloadLink: enlaceDescarga,
            portadaUrl: portadaUrl,
        };

        await saveGameData(gameData);

        // 3. Éxito: Limpiar y Cerrar Modal
        setNombreJuego('');
        setReseñaRapida('');
        setEnlaceDescarga('');
        setImageFile(null);
        setImagenPreviewUrl('');
        
        setLoading(false);
        setVistaActual(false); 

    } catch (err) {
        setLoading(false);
        setError(`Error al guardar: ${err.message}. Revisa la consola y las reglas de Firebase.`);
        console.error("Error completo de guardado:", err);
    }
  };

  return (
    <div className="vista-formulario-juego">
      <h2>➕ Agregar Nuevo Juego:</h2>
      
      <form onSubmit={handleSubmit} className="form-juego">
        <div className="form-group-imagen">
          <div className="imagen-preview">
            {imagenPreviewUrl ? ( 
              <img src={imagenPreviewUrl} alt="Vista previa del juego" className="uploaded-image" />
            ) : (
              <div className="placeholder-image"><span>Imagen del Juego</span></div>
            )}
          </div>
          <label htmlFor="upload-image" className="btn-upload-image">
            Subir Imagen
          </label>
          <input 
            type="file" id="upload-image" accept="image/*" 
            onChange={handleImageUpload} style={{ display: 'none' }} 
          />
        </div>
        
        <div className="form-group">
          <input type="text" placeholder="Nombre del Juego" value={nombreJuego}
            onChange={(e) => setNombreJuego(e.target.value)}
            className="input-field" disabled={loading}
          />
        </div>
        
        <div className="form-group">
          <textarea placeholder="Reseña rápida" value={reseñaRapida}
            onChange={(e) => setReseñaRapida(e.target.value)}
            className="input-field textarea-field" rows="3" disabled={loading}
          ></textarea>
        </div>
        
        <div className="form-group">
          <input type="url" placeholder="Enlace de Descarga" value={enlaceDescarga}
            onChange={(e) => setEnlaceDescarga(e.target.value)}
            className="input-field" disabled={loading}
          />
        </div>
        
        {error && <p className="form-error-message">{error}</p>}
        
        <button type="submit" className="btn-submit-form" disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar Juego'}
        </button>
        
        <button type="button" className="btn-cancel-form" 
          onClick={() => setVistaActual(false)} disabled={loading}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default FormularioJuego;