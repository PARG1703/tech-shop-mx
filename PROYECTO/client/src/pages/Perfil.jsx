import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Perfil = () => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const respuesta = await api.get('/perfil');
        setUsuario(respuesta.data);
        setCargando(false);
      } catch (error) {
        console.error("Error al cargar perfil:", error);
        setCargando(false);
      }
    };
    cargarPerfil();
  }, []);

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando perfil...</h2>;
  if (!usuario) return <h2 style={{ textAlign: 'center', marginTop: '2rem', color: 'red' }}>No hay sesión activa.</h2>;

  return (
    <div className="login-container">
      <div className="login-card" style={{ maxWidth: '600px', textAlign: 'left' }}>
        <h2 style={{ textAlign: 'center' }}>Mi Perfil</h2>
        <p className="login-subtitle" style={{ textAlign: 'center' }}>Bienvenido de nuevo, {usuario.nombre_completo}</p>
        
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
          <div>
            <strong style={{ color: '#666' }}>Nombre de Usuario:</strong>
            <p style={{ margin: '0.2rem 0' }}>@{usuario.username}</p>
          </div>
          <div>
            <strong style={{ color: '#666' }}>Correo / Teléfono:</strong>
            <p style={{ margin: '0.2rem 0' }}>{usuario.contacto}</p>
          </div>
          <div>
            <strong style={{ color: '#666' }}>Ubicación:</strong>
            <p style={{ margin: '0.2rem 0' }}>{usuario.ciudad}, {usuario.pais}</p>
          </div>
          <div>
            <strong style={{ color: '#666' }}>Dirección de Envío:</strong>
            <p style={{ margin: '0.2rem 0' }}>{usuario.calle} #{usuario.numero_ext}, Col. {usuario.colonia}, C.P. {usuario.codigo_postal}</p>
          </div>
        </div>

        <button className="btn-submit" style={{ marginTop: '2rem', background: '#ef4444' }} onClick={() => window.location.href = '/login'}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Perfil;