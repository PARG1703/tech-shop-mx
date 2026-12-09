import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Perfil = () => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const respuesta = await api.get('/perfil');
        setUsuario(respuesta.data);
      } catch (error) {
        console.error("Error al cargar perfil:", error);
      } finally {
        setCargando(false);
      }
    };
    cargarPerfil();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuarioTechShop');
    localStorage.removeItem('rolTechShop');
    navigate('/');
    window.location.reload();
  };

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '3rem', color: '#764ba2' }}>Cargando información...</h2>;
  
  if (!usuario) return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>No hay sesión activa</h2>
      <button onClick={() => navigate('/login')} className="btn btn-primary">Ir al Login</button>
    </div>
  );

  const inicial = usuario.nombre_completo ? usuario.nombre_completo.charAt(0).toUpperCase() : 'U';

  return (
    <div className="profile-dashboard">
      <div className="profile-grid">
        <div className="profile-card profile-info">
          <div className="profile-avatar">{inicial}</div>
          <h3>{usuario.nombre_completo}</h3>
          <p>@{usuario.username}</p>
          
          <div className="info-row"><span className="info-icon">📧</span> {usuario.contacto}</div>
          <div className="info-row"><span className="info-icon">📍</span> {usuario.ciudad}, {usuario.pais}</div>
          
          <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%', marginTop: '1.5rem', border: '2px solid #ef4444', color: '#ef4444', background: 'transparent' }}>
            Cerrar Sesión Segura
          </button>
        </div>

        <div className="profile-card">
          <h4 className="section-title">📦 Dirección de Envío</h4>
          <div className="address-box">
            {usuario.calle ? (
              <><strong>{usuario.calle} #{usuario.numero_ext}</strong><br />Colonia: {usuario.colonia}<br />C.P: {usuario.codigo_postal}<br />{usuario.ciudad}, {usuario.pais}</>
            ) : <span>No has registrado una dirección de envío aún.</span>}
          </div>
          <h4 className="section-title" style={{ marginTop: '2rem' }}>🛒 Últimas Compras</h4>
          <div className="address-box" style={{ textAlign: 'center', color: '#999' }}>No hay compras recientes.</div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;