import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const Registro = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    contacto: '',
    nombre_completo: '',
    username: '',
    pais: '',
    ciudad: '',
    password: ''
  });
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);

    try {
      await api.post('/registro', formData);
      alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
      navigate('/login');
    } catch (err) {
      setError("Error al registrar. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ maxWidth: '600px' }}>
        <h2>Crear Cuenta</h2>
        <p className="login-subtitle">Completa los datos para registrarte</p>
        
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre Completo:</label>
              <input type="text" name="nombre_completo" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Nombre de Usuario:</label>
              <input type="text" name="username" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Correo o Teléfono:</label>
            <input type="text" name="contacto" onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>País:</label>
              <input type="text" name="pais" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Ciudad:</label>
              <input type="text" name="ciudad" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Contraseña:</label>
            <input type="password" name="password" onChange={handleChange} required />
          </div>

          <button type="submit" className="btn-submit" disabled={cargando}>
            {cargando ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>

        <div className="login-links">
          <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Registro;