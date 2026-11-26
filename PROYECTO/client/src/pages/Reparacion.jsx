import { useState } from 'react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const Reparacion = () => {
  const [formData, setFormData] = useState({
    tipo_dispositivo: '',
    modelo: '',
    descripcion: ''
  });
  const [enviado, setEnviado] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);

    try {
      // Enviamos los datos al backend
      const respuesta = await api.post('/solicitar-reparacion', formData);
      
      setOrderId(respuesta.data.id);
      setEnviado(true);
    } catch (err) {
      console.error(err);
      setError("Error al enviar la solicitud. Verifica tu conexión.");
    } finally {
      setCargando(false);
    }
  };

  if (enviado) {
    return (
      <div className="reparacion-container">
        <div className="success-card">
          <h2>¡Solicitud Enviada!</h2>
          <p>Tu solicitud de diagnóstico ha sido recibida.</p>
          <p>Tu orden de servicio es la <b>#{orderId}</b>.</p>
          <p>Pronto nos pondremos en contacto contigo para darte el presupuesto.</p>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="reparacion-container">
      <div className="reparacion-card">
        <h2>Módulo de Solicitud de Reparación</h2>
        <p className="reparacion-subtitle">Cuéntanos qué le pasó a tu equipo y te daremos un diagnóstico.</p>

        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit} className="reparacion-form">
          <div className="form-row">
            <div className="form-group">
              <label>Tipo de Dispositivo:</label>
              <select name="tipo_dispositivo" onChange={handleChange} required>
                <option value="">Selecciona una opción</option>
                <option value="celular">Celular</option>
                <option value="laptop">Laptop</option>
                <option value="tablet">Tablet</option>
                <option value="computadora">Computadora de Escritorio</option>
                <option value="audifonos">Audífonos</option>
              </select>
            </div>

            <div className="form-group">
              <label>Marca / Modelo:</label>
              <input 
                type="text" 
                name="modelo" 
                placeholder="Ej. iPhone 13 Pro, Dell XPS 13..." 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Descripción de la Falla:</label>
            <textarea 
              name="descripcion"
              rows="4" 
              placeholder="Describe detalladamente el problema..." 
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Evidencia (Fotos del daño):</label>
            <div className="file-upload">
              <p>📷 Haz clic para subir imágenes (Máximo 5 fotos)</p>
              {/* Nota: Por ahora es visual, no procesamos el archivo en el mock */}
              <input type="file" multiple accept="image/*" />
            </div>
          </div>

          <button type="submit" className="btn-submit" disabled={cargando}>
            {cargando ? 'Enviando solicitud...' : 'Enviar Solicitud de Diagnóstico'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reparacion;