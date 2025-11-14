import React, { useEffect, useState } from "react";
import { getReviews } from "../firebaseUtils";
import FormularioReseña from "./FormularioReseña";


function VistaReseñas({ juego, onClose }) {
  const [reseñas, setReseñas] = useState([]);
  const [mostrandoFormulario, setMostrandoFormulario] = useState(false);

  const cargarReseñas = async () => {
    try {
      const data = await getReviews(juego.id);
      setReseñas(data);
    } catch (err) {
      console.error("Error cargando reseñas:", err);
    }
  };

  useEffect(() => {
    cargarReseñas();
  }, []);

  return (
    <div className="vista-reseñas">
      <h2>Reseñas de {juego.name}</h2>
      <button className="btn-add-review" onClick={() => setMostrandoFormulario(true)}>
        ➕ Agregar reseña
      </button>

      {reseñas.length === 0 ? (
        <p className="no-reviews">Aún no hay reseñas.</p>
      ) : (
        <ul className="lista-reseñas">
          {reseñas.map((r) => (
            <li key={r.id}>
              <strong>{r.nombre}</strong>
              <p>{r.texto}</p>
              <hr />
            </li>
          ))}
        </ul>
      )}

      {mostrandoFormulario && (
        <FormularioReseña
          gameId={juego.id}
          onClose={() => setMostrandoFormulario(false)}
          onAdded={() => {
            setMostrandoFormulario(false);
            cargarReseñas();
          }}
        />
      )}

      <button className="btn-close" onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
}

export default VistaReseñas;
