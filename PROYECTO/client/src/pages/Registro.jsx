import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const Registro = () => {
  const navigate = useNavigate();
  
  // 1. Agregamos confirmPassword y los estados que faltaban
  const [formData, setFormData] = useState({
    contacto: '',
    nombre_completo: '',
    username: '',
    pais: '',
    ciudad: '',
    password: '',
    confirmPassword: ''
  });
  
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones de seguridad
    if (formData.password !== formData.confirmPassword) {
        return setError("Las contraseñas no coinciden. Por favor, verifica.");
    }
    if (formData.password.length < 6) {
        return setError("La contraseña debe tener al menos 6 caracteres.");
    }
    
    setCargando(true);
    setError(null);

    try {
      // Enviamos los datos al backend (ignoramos confirmPassword en el envío)
      const { confirmPassword, ...datosEnvio } = formData;
      await api.post('/registro', datosEnvio);
      toast.success('¡Registro exitoso! Ahora puedes iniciar sesión.');
      navigate('/login');
    } catch (err) {
      setError("Error al registrar. El usuario o correo podrían ya existir.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ maxWidth: '600px' }}>
        <h2>Crear Cuenta</h2>
        <p className="login-subtitle">Completa los datos para registrarte</p>
        
        {error && <div style={{ color: 'red', marginBottom: '1rem', fontWeight: 'bold' }}>{error}</div>}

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

          {/* NUEVO CAMPO DE CONFIRMACIÓN */}
          <div className="form-group">
            <label>Confirmar Contraseña:</label>
            <input type="password" name="confirmPassword" onChange={handleChange} placeholder="Repite tu contraseña" required />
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