import React, { useState } from "react";
import LoginForm from "./components/FormularioInicioSesion/Form";
import FormRegistro from "./components/FormularioRegistro/FormRegistro";
import PrincipalHome from "./components/PaginaPrincipal/PrincipalHome";

function App() {
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarHome, setMostrarHome] = useState(false);

  return (
    <div>
      {mostrarHome ? (
        <PrincipalHome onLogout={() => setMostrarHome(false)} />
      ) : mostrarRegistro ? (
        <FormRegistro onVolver={() => setMostrarRegistro(false)} />
      ) : (
        <LoginForm
          onRegistroClick={() => setMostrarRegistro(true)}
          onLoginSuccess={() => setMostrarHome(true)}
        />
      )}
    </div>
  );
}

export default App;
