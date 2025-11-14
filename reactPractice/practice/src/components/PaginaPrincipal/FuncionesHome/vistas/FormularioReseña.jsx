import React, { useEffect, useState } from "react";
import { saveReview, getReviews } from "../firebaseUtils";
import { db } from "../../../../firebaseConfig";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import "./FormularioReseña.css";

function FormularioReseña({ juego, onClose }) {
  const [reseñas, setReseñas] = useState([]);
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [modoEdicion, setModoEdicion] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cargarReseñas();
  }, []);

  const cargarReseñas = async () => {
    try {
      const data = await getReviews(juego.id);
      setReseñas(data);
    } catch (e) {
      console.error(e);
      alert("Error al cargar reseñas");
    }
  };

  const handleGuardarReseña = async () => {
    if (!autor || !texto) return alert("Completa todos los campos");
    setLoading(true);
    try {
      if (modoEdicion) {
        const ref = doc(db, "reseñas", modoEdicion);
        await updateDoc(ref, { autor, texto });
        setModoEdicion(null);
      } else {
        await saveReview(juego.id, { autor, texto });
      }
      setAutor("");
      setTexto("");
      cargarReseñas();
    } catch (e) {
      alert("Error al guardar reseña");
    } finally {
      setLoading(false);
    }
  };

  const handleEditar = (id) => {
    const reseña = reseñas.find((r) => r.id === id);
    setAutor(reseña.autor);
    setTexto(reseña.texto);
    setModoEdicion(id);
  };


  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta reseña?")) return;
    try {
      const ref = doc(db, "reseñas", id);
      await deleteDoc(ref);
      cargarReseñas();
    } catch (e) {
      alert("Error al eliminar reseña");
    }
  };

  const reseñasFiltradas = reseñas.filter(
    (r) =>
      r.autor?.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.texto?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="modal-reseñas">
      <h2>📝 Reseñas de {juego.name}</h2>

      <div className="acciones-reseña">
        <input
          type="text"
          holdeplacer="Buscar reseña..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-buscar"
        />
      </div>
      
      <div className="formulario-reseña">
        <input
          type="text"
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          className="input-field"
        />
        <textarea
          placeholder="Escribe tu reseña..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          className="input-field textarea-field"
          rows="3"
        />

        <button
          className="btn-guardar"
          onClick={handleGuardarReseña}
          disabled={loading}
        >
          {loading
            ? "Guardando..."
            : modoEdicion
            ? "Guardar Cambios"
            : "Guardar Reseña"}
        </button>
      </div>

      <div className="lista-reseñas">
        {reseñasFiltradas.length === 0 ? (
          <p className="sin-reseñas">No hay reseñas aún.</p>
        ) : (
          reseñasFiltradas.map((r) => (
            <div key={r.id} className="reseña-item">
              <p>
                <strong>{r.autor}</strong>: {r.texto}
              </p>
              <div className="botones-reseña">
                <button
                  className="btn-editar"
                  onClick={() => handleEditar(r.id)}
                >
                  Editar
                </button>
                <button
                  className="btn-eliminar"
                  onClick={() => handleEliminar(r.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <button className="btn-cerrar" onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
}

export default FormularioReseña;
