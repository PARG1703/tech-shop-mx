import { useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const AdminProductos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(false);
  
  // Estado del formulario con el campo 'imagen' como texto
  const [formData, setFormData] = useState({
    id: null, 
    nombre: '', 
    categoria: 'celulares', 
    marca: 'samsung', 
    estado: 'excelente', 
    precio: '', 
    descripcion: '', 
    imagen: ''
  });

  const cargarProductos = async () => {
    try {
      const res = await api.get('/productos');
      setProductos(res.data);
    } catch (error) {
      console.error("Error al cargar productos", error);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      if (formData.id) {
        // Actualizar producto existente
        await api.put(`/admin/productos/${formData.id}`, formData);
        toast.success('Producto actualizado correctamente');
      } else {
        // Crear nuevo producto
        await api.post('/admin/productos', formData);
        toast.success('Producto creado correctamente');
      }
      
      // Limpiar formulario
      setFormData({ id: null, nombre: '', categoria: 'celulares', marca: 'samsung', estado: 'excelente', precio: '', descripcion: '', imagen: '' });
      cargarProductos();

    } catch (error) {
      console.error(error);
      toast.error('Error al guardar el producto');
    } finally {
      setCargando(false);
    }
  };

  const handleEditar = (prod) => {
    setFormData(prod);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Sube la pantalla al formulario
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este producto?")) {
      try {
        await api.delete(`/admin/productos/${id}`);
        cargarProductos();
      } catch (error) {
      toast.success('Producto eliminado');
      }
    }
  };

  // Función auxiliar para formatear la URL de la imagen
  const getImageUrl = (imagen) => {
    if (!imagen) return 'https://via.placeholder.com/50?text=Sin+Imagen';
    // Si la URL ya tiene http, la usamos tal cual
    if (imagen.startsWith('http')) return imagen;
    // Si solo es el nombre (ej. "Samsung-A56.jpg.jpeg"), le agregamos la ruta de tu carpeta Img
    return `http://localhost:3000/img/${imagen}`;
  };

  return (
    <div className="catalogo-container" style={{ maxWidth: '1000px' }}>
      <h2>Panel de Administración (CRUD SQL Server)</h2>
      
      {/* FORMULARIO */}
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '10px', marginBottom: '2rem', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <h3>{formData.id ? '✏️ Editar Producto' : '➕ Agregar Nuevo Producto'}</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <input name="nombre" placeholder="Nombre del producto" value={formData.nombre} onChange={handleChange} required className="search-input" />
          <input name="precio" type="number" placeholder="Precio ($)" value={formData.precio} onChange={handleChange} required className="search-input" />
          <input name="marca" placeholder="Marca (ej. apple, samsung)" value={formData.marca} onChange={handleChange} className="search-input" />
          
          <select name="categoria" value={formData.categoria} onChange={handleChange} className="select-filtro">
            <option value="celulares">Celulares</option>
            <option value="laptops">Laptops</option>
            <option value="tablets">Tablets</option>
            <option value="audifonos">Audífonos</option>
          </select>

          <select name="estado" value={formData.estado} onChange={handleChange} className="select-filtro">
            <option value="excelente">Excelente</option>
            <option value="bueno">Bueno</option>
            <option value="regular">Regular</option>
          </select>
          
          {/* INPUT DE TEXTO PARA LA URL DE LA IMAGEN */}
          <input 
            name="imagen" 
            placeholder="Ej. Samsung-A56.jpg.jpeg o https://..." 
            value={formData.imagen} 
            onChange={handleChange} 
            className="search-input" 
          />
        </div>
        
        <textarea name="descripcion" placeholder="Descripción del producto..." value={formData.descripcion} onChange={handleChange} style={{ width: '100%', marginTop: '1rem', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontFamily: 'inherit' }} rows="3"></textarea>
        
        <div style={{ marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" style={{ background: '#764ba2' }} disabled={cargando}>
            {cargando ? 'Guardando...' : (formData.id ? 'Actualizar Producto' : 'Guardar Producto')}
          </button>
          {formData.id && (
            <button type="button" onClick={() => setFormData({ id: null, nombre: '', categoria: 'celulares', marca: 'samsung', estado: 'excelente', precio: '', descripcion: '', imagen: '' })} style={{ marginLeft: '10px', padding: '0.6rem 1rem', border: 'none', background: '#ccc', borderRadius: '5px', cursor: 'pointer' }}>
              Cancelar Edición
            </button>
          )}
        </div>
      </form>

      {/* TABLA DE PRODUCTOS */}
      <div style={{ background: 'white', padding: '1rem', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #764ba2', color: '#333' }}>
              <th style={{ padding: '10px' }}>ID</th>
              <th style={{ padding: '10px' }}>Imagen</th>
              <th style={{ padding: '10px' }}>Nombre</th>
              <th style={{ padding: '10px' }}>Precio</th>
              <th style={{ padding: '10px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{p.id}</td>
                <td style={{ padding: '10px' }}>
                  {/* Usamos la función getImageUrl para evitar imágenes rotas */}
                  <img 
                    src={
            p.imagen 
            ? (p.imagen.startsWith('http') ? p.imagen : `http://localhost:3000/img/${p.imagen}`) 
            : 'https://via.placeholder.com/50?text=Error'
        } 
        alt={p.nombre} 
        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }} 
        // Este onError muestra una imagen de respaldo si la ruta falla
        onError={(e) => { e.target.src = 'https://via.placeholder.com/50?text=Error'; }} 
                  />
                </td>
                <td style={{ padding: '10px' }}>{p.nombre}</td>
                <td style={{ padding: '10px' }}>${p.precio}</td>
                <td style={{ padding: '10px' }}>
                  <button onClick={() => handleEditar(p)} style={{ marginRight: '10px', background: '#3b82f6', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>Editar</button>
                  <button onClick={() => handleEliminar(p.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProductos;