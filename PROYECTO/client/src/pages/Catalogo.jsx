import { useState, useEffect } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const Catalogo = () => {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await api.get('/productos');
        setProductos(respuesta.data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setCargando(false);
      }
    };
    cargarProductos();
  }, []);

  const handleAddToCart = async (id) => {
    const usuario = localStorage.getItem('usuarioTechShop');
    if (!usuario) {
        toast.error('Debes iniciar sesión para comprar.');
        window.location.href = '/login'; // O usa navigate('/login') si usas react-router
        return;
    }
    try {
      await api.post('/carrito/add', { producto_id: id });
      toast.success('¡Producto agregado al carrito!');
    } catch (error) {
      toast.error('Error al agregar al carrito.');
    }
  };

  // Función para arreglar la URL de la imagen
  const getImageUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/300x300?text=Sin+Imagen';
    if (img.startsWith('http')) return img; // Si ya es una URL completa
    return `http://localhost:3000/img/${img}`; // Si es solo el nombre del archivo
  };

  const productosFiltrados = productos.filter((p) => {
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaFiltro === 'todas' || p.categoria === categoriaFiltro;
    return coincideBusqueda && coincideCategoria;
  });

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando catálogo...</h2>;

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

      {/* AQUÍ ESTÁ EL TRUCO: La cuadrícula con la clase products-grid */}
      <div className="products-grid">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto) => (
            <div key={producto.id} className="product-card">
              <img src={getImageUrl(producto.imagen)} alt={producto.nombre} className="product-image" />
              <div className="product-info">
                <span className={`badge-estado ${producto.estado}`}>
                  {producto.estado.charAt(0).toUpperCase() + producto.estado.slice(1)}
                </span>
                <h3>{producto.nombre}</h3>
                <p className="product-desc">{producto.descripcion}</p>
                <div className="product-footer">
                  <span className="product-price">${Number(producto.precio).toLocaleString('es-MX')}</span>
                  <button onClick={() => handleAddToCart(producto.id)} className="btn btn-small" style={{ background: '#10b981' }}>
                    🛒 Agregar
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No se encontraron productos.</p>
        )}
      </div>
    </div>
  );
};

export default Catalogo;