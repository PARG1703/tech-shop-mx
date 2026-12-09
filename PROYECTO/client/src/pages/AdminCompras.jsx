import { useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const AdminCompras = () => {
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await api.get('/admin/compras');
        setCompras(res.data);
      } catch (error) { toast.error('Error al cargar ventas'); }
    };
    cargar();
  }, []);

  return (
    <div className="catalogo-container" style={{ maxWidth: '1000px', marginTop: '2rem' }}>
      <h2>Historial de Ventas</h2>
      <div style={{ background: 'white', padding: '1rem', borderRadius: '10px', marginTop: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #764ba2' }}>
              <th style={{ padding: '10px' }}>ID Orden</th>
              <th style={{ padding: '10px' }}>Cliente</th>
              <th style={{ padding: '10px' }}>Fecha</th>
              <th style={{ padding: '10px' }}>Total</th>
              <th style={{ padding: '10px' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {compras.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>#{c.id}</td>
                <td style={{ padding: '10px' }}>{c.cliente}</td>
                <td style={{ padding: '10px' }}>{new Date(c.fecha_orden).toLocaleDateString()}</td>
                <td style={{ padding: '10px', fontWeight: 'bold', color: '#10b981' }}>${c.total}</td>
                <td style={{ padding: '10px' }}>{c.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminCompras;