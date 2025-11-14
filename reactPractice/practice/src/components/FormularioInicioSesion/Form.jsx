import React, { useState } from 'react';
import './FormStyle.css';
import LogoImage from '../../Images/LogoGameTrackerIA.png';

// 🔑 IMPORTACIONES DE FIREBASE AUTH
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";

function LoginForm({ onRegistroClick, onLoginSuccess }) {
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      //AutentificacionFireBase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log('Inicio de sesión exitoso. UID:', user.uid);
      setSuccess('✅ ¡Inicio de sesión exitoso!');
      
      setEmail('');
      setPassword('');
      
      setTimeout(() => {
          onLoginSuccess(); 
      }, 1000); 
      
    } catch (err) {
      console.error(err);
      
      let errorMessage = "Error al iniciar sesión. Intenta nuevamente.";
      //Errores
      if (err.code === 'auth/invalid-email') {
        errorMessage = 'El formato del correo electrónico es inválido.';
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        errorMessage = 'Credenciales inválidas (correo o contraseña incorrectos).';
      }
      setError(`❌ ${errorMessage}`);
      
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="form-section">
        <div className="form-container">
          <div className="login-container">
            <h2 className="login-title">Iniciar Sesión</h2>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Correo electrónico:
                </label>
                <input
                  type="email" 
                  id="email"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="form-input"
                  placeholder="Ingresa tu correo electrónico" 
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Contraseña:
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="Ingresa tu contraseña"
                  required
                  disabled={isLoading}
                />
              </div>
              
              <button 
                type="submit" 
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
              </button>
            </form>
            
            <div className="form-footer">
              <button
                type='button'
                className='forgot-password'
                onClick={onRegistroClick}
              >
                ¿No tienes cuenta? Registrate Aquí 
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="image-section">
        <img 
          src={LogoImage}
          alt="Game Tracker IA Logo" 
          className="banner-image"
        />
        
      </div>
    </div>
  );
}

export default LoginForm;