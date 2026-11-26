import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Catalogo = () => {
  // 1. Inicializamos el estado como un arreglo vacío. Ya NO usamos el arreglo hardcoded.
  const [todosLosProductos, setTodosLosProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect se ejecuta automáticamente al montar el componente
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        // Petición HTTP asíncrona a Node.js
        const respuesta = await api.get('/productos');
        setTodosLosProductos(respuesta.data); // Actualiza el estado con la data del backend
        setCargando(false);
      } catch (err) {
        console.error("Error al conectar con el backend:", err);
        setError("Error de red: No se pudo conectar con el servidor.");
        setCargando(false);
      }
    };
    
    cargarProductos();
  }, []); // El arreglo vacío [] indica que solo se ejecute una vez al inicio

  // 3. Lógica de filtrado sobre el estado dinámico
  const productosFiltrados = todosLosProductos.filter((producto) => {
    const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaFiltro === 'todas' || producto.categoria === categoriaFiltro;
    return coincideBusqueda && coincideCategoria;
  });

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando catálogo desde el servidor...</h2>;
  if (error) return <h2 style={{ textAlign: 'center', marginTop: '2rem', color: 'red' }}>{error}</h2>;

  return (
    <div className="catalogo-container">
      <div className="catalogo-header">
        <h2>Catálogo de Dispositivos</h2>
        <p>Encuentra la mejor tecnología reacondicionada con garantía.</p>
      </div>

      <div className="filtros-bar">
        <input 
          type="text" 
          placeholder="🔍 Buscar dispositivo..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="search-input"
        />
        
        <select 
          value={categoriaFiltro} 
          onChange={(e) => setCategoriaFiltro(e.target.value)}
          className="select-filtro"
        >
          <option value="todas">Todas las categorías</option>
          <option value="celulares">Celulares</option>
          <option value="laptops">Laptops</option>
          <option value="tablets">Tablets</option>
          <option value="audifonos">Audífonos</option>
        </select>
      </div>

      <div className="products-grid">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto) => (
            <div key={producto.id} className="product-card">
              {/* Usamos un placeholder de imagen temporal */}
              <img src={`https://via.placeholder.com/300x300?text=${producto.nombre}`} alt={producto.nombre} className="product-image" />
              <div className="product-info">
                <span className={`badge-estado ${producto.estado}`}>
                  {producto.estado.charAt(0).toUpperCase() + producto.estado.slice(1)}
                </span>
                <h3>{producto.nombre}</h3>
                <div className="product-footer">
                  <span className="product-price">${Number(producto.precio).toLocaleString('es-MX')}</span>
                  <button className="btn btn-small">Detalles</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No se encontraron productos con esos filtros.</p>
        )}
      </div>
    </div>
  );
};

export default Catalogo;