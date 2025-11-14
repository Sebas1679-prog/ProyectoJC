import React, { useState } from "react";
import { updateGameData, deleteGame, uploadGameImage } from "../firebaseUtils";
import "./VistaJuegoDetallado.css";
import Modal from "../juegos/modal";
import VistaReseñas from "./VistaReseñas";
import FormularioReseña from './FormularioReseña';


function VistaJuegoDetallado({ juego, cambiarVista }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [nombreJuego, setNombreJuego] = useState(juego.name);
  const [reseñaRapida, setReseñaRapida] = useState(juego.description || "");
  const [enlaceDescarga, setEnlaceDescarga] = useState(juego.downloadLink || "");
  const [imagenPreviewUrl, setImagenPreviewUrl] = useState(juego.portadaUrl);
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState(juego.status || "Pendiente");
  const [score, setScore] = useState(juego.score || 0);
  const [hoursPlayed, setHoursPlayed] = useState(juego.hoursPlayed || 0);
  const [loading, setLoading] = useState(false);
  const [mostrarReseñas, setMostrarReseñas] = useState(false);
  


  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagenPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleGuardarCambios = async () => {
    setLoading(true);
    try {
      let portadaUrl = juego.portadaUrl;
      if (imageFile) {
        portadaUrl = await uploadGameImage(
          imageFile,
          juego.userId || "usuario_prueba_123"
        );
      }

      const newHours = parseInt(hoursPlayed);
      if (isNaN(newHours) || newHours < 0) {
        alert("Por favor, ingresa un número de horas válido.");
        setLoading(false);
        return;
      }

      await updateGameData(juego.id, {
        name: nombreJuego,
        description: reseñaRapida,
        downloadLink: enlaceDescarga,
        portadaUrl,
        status,
        score,
        hoursPlayed: newHours,
      });

      alert("✅ Cambios guardados correctamente");
      setModoEdicion(false);
    } catch (err) {
      alert("❌ Error al guardar: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async () => {
    if (!window.confirm("¿Seguro que quieres eliminar este juego?")) return;
    try {
      await deleteGame(juego.id, juego.portadaUrl);
      alert("🗑️ Juego eliminado");
      cambiarVista("biblioteca");
    } catch (err) {
      alert("❌ Error al eliminar: " + err.message);
    }
  };

  const renderStars = () =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        onClick={() => modoEdicion && setScore(i + 1)}
        style={{
          color: i + 1 <= score ? "gold" : "#444",
          cursor: modoEdicion ? "pointer" : "default",
        }}
      >
        ★
      </span>
    ));

  return (
    <div className="vista-detalles">
      <div className="detalles-header">
        {modoEdicion ? (
          <input
            type="text"
            value={nombreJuego}
            onChange={(e) => setNombreJuego(e.target.value)}
            className="input-field"
          />
        ) : (
          <h1>{nombreJuego}</h1>
        )}

        <button
          className="btn-edit"
          onClick={() => setModoEdicion(!modoEdicion)}
          disabled={loading}
        >
          {modoEdicion ? "Cancelar" : "Editar"}
        </button>
      </div>

      <div className="content-grid">
        <div className="image-container">
          <img
            src={imagenPreviewUrl}
            alt={`Portada de ${nombreJuego}`}
            className="game-image"
          />
          {modoEdicion && (
            <>
              <label htmlFor="upload-image" className="btn-upload-image">
                Cambiar Imagen
              </label>
              <input
                type="file"
                id="upload-image"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: "none" }}
              />
            </>
          )}
        </div>

        <div className="description-box">
          <h3>Descripción:</h3>
          {modoEdicion ? (
            <textarea
              value={reseñaRapida}
              onChange={(e) => setReseñaRapida(e.target.value)}
              className="input-field textarea-field"
            />
          ) : (
            <p>{reseñaRapida || "Sin descripción añadida."}</p>
          )}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <p>Link de Descarga:</p>
          {modoEdicion ? (
            <input
              type="url"
              value={enlaceDescarga}
              onChange={(e) => setEnlaceDescarga(e.target.value)}
              className="input-field"
            />
          ) : (
            <a
              href={enlaceDescarga}
              target="_blank"
              rel="noopener noreferrer"
              className="link-descarga"
            >
              Abrir Link
            </a>
          )}
        </div>

        <div className="stat-item registro-horas-container">
          <p>Horas Jugadas:</p>
          <input
            type="number"
            min="0"
            value={hoursPlayed}
            onChange={(e) => setHoursPlayed(e.target.value)}
            className="input-hours"
            disabled={!modoEdicion}
          />
        </div>

        <div className="stat-item">
          <p>Calificación:</p>
          <div className="rating-container">{renderStars()}</div>
        </div>

        <div className="stat-item">
          <p>Estado:</p>
          <div className="status-buttons">
            <button
              className={status === "Completado" ? "active" : ""}
              onClick={() => modoEdicion && setStatus("Completado")}
            >
              Completado
            </button>
            <button
              className={status === "Pendiente" ? "active" : ""}
              onClick={() => modoEdicion && setStatus("Pendiente")}
            >
              Pendiente
            </button>
          </div>
        </div>
      </div>

      {modoEdicion && (
        <div className="form-buttons">
          <button
            className="btn-submit-form"
            onClick={handleGuardarCambios}
            disabled={loading}
          >
            {loading ? "Guardando..." : "Guardar Cambios"}
          </button>
          <button
            className="btn-delete-form"
            onClick={handleEliminar}
            disabled={loading}
          >
            Eliminar Juego
          </button>
        </div>
      )}

      <button className="btn-volver" onClick={() => cambiarVista("biblioteca")}>
        ← Volver a la Biblioteca
      </button>
      <button className="btn-volver" onClick={() => setMostrarReseñas(true)}>
  Ver Reseñas
</button>

<Modal isOpen={mostrarReseñas} onClose={() => setMostrarReseñas(false)} title={`Reseñas de ${juego.name}`}>
  <FormularioReseña juego={juego} onClose={() => setMostrarReseñas(false)} />
</Modal>


      
    </div>
  );
}

export default VistaJuegoDetallado;
