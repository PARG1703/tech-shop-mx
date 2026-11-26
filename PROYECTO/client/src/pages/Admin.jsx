import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Admin = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarSolicitudes = async () => {
      try {
        const respuesta = await api.get('/admin/reparaciones');
        setSolicitudes(respuesta.data);
        setCargando(false);
      } catch (error) {
        console.error("Error al cargar admin:", error);
        setCargando(false);
      }
    };
    cargarSolicitudes();
  }, []);

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando panel de administración...</h2>;

  return (
    <div className="catalogo-container" style={{ maxWidth: '1000px' }}>
      <div className="catalogo-header">
        <h2>Panel de Administración</h2>
        <p>Gestión de solicitudes y personal de Tech Shop MX.</p>
      </div>

      <div style={{ background: 'white', borderRadius: '10px', padding: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee', color: '#666' }}>
              <th style={{ padding: '1rem' }}>ID Orden</th>
              <th style={{ padding: '1rem' }}>Cliente</th>
              <th style={{ padding: '1rem' }}>Dispositivo</th>
              <th style={{ padding: '1rem' }}>Tipo de Pedido</th>
              <th style={{ padding: '1rem' }}>Estado</th>
              <th style={{ padding: '1rem' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.map((sol) => (
              <tr key={sol.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>#{sol.id}</td>
                <td style={{ padding: '1rem' }}>{sol.nombre_completo}</td>
                <td style={{ padding: '1rem' }}>{sol.tipo_dispositivo} (Falla: {sol.descripcion_falla})</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ background: '#e0e7ff', color: '#4338ca', padding: '0.2rem 0.6rem', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    {sol.tipo_pedido}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ color: sol.estado === 'Pendiente' ? '#f59e0b' : sol.estado === 'Listo' ? '#10b981' : '#3b82f6', fontWeight: 'bold' }}>
                    {sol.estado}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button className="btn-small" style={{ padding: '0.4rem 0.8rem', background: '#764ba2', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Actualizar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;