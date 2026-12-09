import { useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const Admin = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [trabajadores, setTrabajadores] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarDatos = async () => {
    try {
      // Pedimos las reparaciones Y la lista de personal al mismo tiempo
      const [resRep, resPer] = await Promise.all([
        api.get('/admin/reparaciones'),
        api.get('/admin/personal')
      ]);
      setSolicitudes(resRep.data);
      setTrabajadores(resPer.data);
    } catch (error) {
      toast.error("Error al cargar datos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { 
    cargarDatos(); 
  }, []);

  const handleActualizar = async (id, nuevoEstado, nuevoTrabajador) => {
    try {
        const solicitudActual = solicitudes.find(s => s.id === id);
        
        // Si el usuario cambió el estado, usamos ese. Si no, mantenemos el actual.
        const estadoFinal = nuevoEstado !== undefined ? nuevoEstado : solicitudActual.estado;
        // Si el usuario asignó un trabajador, usamos ese. Si no, mantenemos el actual.
        const trabajadorFinal = nuevoTrabajador !== undefined ? nuevoTrabajador : solicitudActual.trabajador_id;

        await api.put(`/admin/reparaciones/${id}`, { 
            estado: estadoFinal, 
            trabajador_id: trabajadorFinal 
        });
        
        toast.success('Reparación actualizada');
        cargarDatos(); // Recargar tabla para ver el cambio
    } catch (error) {
        toast.error('Error al actualizar');
    }
  };

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando reparaciones...</h2>;

  return (
    <div className="catalogo-container" style={{ maxWidth: '1200px' }}>
      <h2>Gestión de Reparaciones</h2>
      
      <div style={{ background: 'white', padding: '1rem', borderRadius: '10px', marginTop: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #764ba2', color: '#333' }}>
              <th style={{ padding: '10px' }}>ID</th>
              <th style={{ padding: '10px' }}>Cliente</th>
              <th style={{ padding: '10px' }}>Dispositivo / Falla</th>
              <th style={{ padding: '10px' }}>Asignar Técnico</th>
              <th style={{ padding: '10px' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {solicitudes.length > 0 ? (
              solicitudes.map((sol) => (
                <tr key={sol.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>#{sol.id}</td>
                  <td style={{ padding: '10px' }}>{sol.cliente || 'Invitado'}</td>
                  <td style={{ padding: '10px' }}>
                    <strong>{sol.tipo_dispositivo}</strong><br />
                    <span style={{ fontSize: '0.85rem', color: '#666' }}>{sol.descripcion_falla}</span>
                  </td>
                  
                  {/* SELECTOR DE TÉCNICO */}
                  <td style={{ padding: '10px' }}>
                    <select 
                      value={sol.trabajador_id || ''} 
                      onChange={(e) => handleActualizar(sol.id, sol.estado, e.target.value)}
                      style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc', cursor: 'pointer' }}
                    >
                      <option value="">Sin asignar</option>
                      {trabajadores.map(t => (
                        <option key={t.id} value={t.id}>{t.nombre} ({t.puesto})</option>
                      ))}
                    </select>
                  </td>

                  {/* SELECTOR DE ESTADO */}
                  <td style={{ padding: '10px' }}>
                    <select 
                      value={sol.estado} 
                      onChange={(e) => handleActualizar(sol.id, e.target.value, sol.trabajador_id)}
                      style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En Proceso">En Proceso</option>
                      <option value="Listo">Listo</option>
                      <option value="Entregado">Entregado</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No hay solicitudes de reparación.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;