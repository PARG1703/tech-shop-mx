import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const Login = () => {
  const [identificador, setIdentificador] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // DETIENE LA RECARGA NATIVA DE HTML
    setError(null);
    setCargando(true);

    try {
      const respuesta = await api.post('/login', {
        identificador,
        password
      });
      
      localStorage.setItem('usuarioTechShop', 'AdminTest'); 
      navigate('/'); 
    } catch (err) {
      setError("Credenciales incorrectas o error de servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

        {/* AQUÍ ESTÁ LA MAGIA: onSubmit evita que la página se recargue */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario o Correo:</label>
            <input 
              type="text" 
              value={identificador}
              onChange={(e) => setIdentificador(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña:</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          {/* type="submit" es vital para que el onSubmit se dispare */}
          <button type="submit" className="btn-submit" disabled={cargando}>
            {cargando ? 'Verificando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="login-links">
          <a href="#">¿Olvidaste tu contraseña?</a>
          <p>¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;