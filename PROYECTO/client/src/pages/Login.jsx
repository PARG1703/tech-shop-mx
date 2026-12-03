import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api'; // <-- CRUCIAL

const Login = () => {
  const [identificador, setIdentificador] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();
        // Guardamos un estado de sesión simulado en el navegador
      localStorage.setItem('usuarioTechShop', 'AdminTest'); 
      
      // Redirigimos al usuario a la página de inicio
      navigate('/'); 

  const handleSubmit = async (e) => {
    e.preventDefault(); // <-- ESTO EVITA QUE LA PÁGINA SE RECARGUE
    setError(null);
    setCargando(true);

    try {
      const respuesta = await api.post('/login', {
        identificador,
        password
      });
      console.log("Respuesta del servidor:", respuesta.data);
      navigate('/'); 
    } catch (err) {
      console.error("Error de autenticación:", err);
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

        {/* OJO AQUÍ: El onSubmit y el type="submit" son obligatorios */}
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