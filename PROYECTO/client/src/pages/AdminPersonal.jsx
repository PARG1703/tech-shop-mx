import { useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast'; // Asegúrate de tener instalado react-hot-toast

const AdminPersonal = () => {
  const [personal, setPersonal] = useState([]);
  const [formData, setFormData] = useState({ nombre: '', puesto: '', telefono: '', correo: '' });

    const cargarPersonal = async () => {
    try {
      const res = await api.get('/admin/personal');
      // Si res.data es un arreglo, lo usa. Si no, usa un arreglo vacío.
      if (Array.isArray(res.data)) {
        setPersonal(res.data);
      } else {
        console.error("El backend no devolvió una lista:", res.data);
        setPersonal([]); 
      }
    } catch (error) {
      console.error("Error al cargar personal", error);
      setPersonal([]);
    }
  };

  useEffect(() => { 
    cargarPersonal(); 
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/personal', formData);
      toast.success('Empleado registrado');
      setFormData({ nombre: '', puesto: '', telefono: '', correo: '' });
      cargarPersonal();
    } catch (error) {
      toast.error('Error al registrar empleado');
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar empleado?')) {
      try {
        await api.delete(`/admin/personal/${id}`);
        toast.success('Empleado eliminado');
        cargarPersonal();
      } catch (error) {
        toast.error('Error al eliminar');
      }
    }
  };

  return (
    <div className="catalogo-container" style={{ maxWidth: '1000px', marginTop: '2rem' }}>
      <h2>Gestión de Personal</h2>
      
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '10px', marginBottom: '2rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <h3>Registrar Nuevo Empleado</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <input name="nombre" placeholder="Nombre completo" value={formData.nombre} onChange={handleChange} required className="search-input" />
          <input name="puesto" placeholder="Puesto (ej. Técnico)" value={formData.puesto} onChange={handleChange} required className="search-input" />
          <input name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleChange} className="search-input" />
          <input name="correo" placeholder="Correo electrónico" value={formData.correo} onChange={handleChange} className="search-input" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', background: '#ffffff' }}>Agregar Empleado</button>
      </form>

      <div style={{ background: 'white', borderRadius: '10px', padding: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #764ba2' }}>
              <th style={{ padding: '1rem' }}>ID</th>
              <th style={{ padding: '1rem' }}>Nombre</th>
              <th style={{ padding: '1rem' }}>Puesto</th>
              <th style={{ padding: '1rem' }}>Contacto</th>
              <th style={{ padding: '1rem' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {personal.length > 0 ? (
              personal.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem' }}>{p.id}</td>
                  <td style={{ padding: '1rem' }}>{p.nombre}</td>
                  <td style={{ padding: '1rem' }}>{p.puesto}</td>
                  <td style={{ padding: '1rem' }}>{p.telefono} / {p.correo}</td>
                  <td style={{ padding: '1rem' }}>
                    <button onClick={() => handleEliminar(p.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>Eliminar</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No hay empleados registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPersonal;