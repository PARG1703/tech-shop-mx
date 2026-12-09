import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api'; // <-- Importamos Axios

const Home = () => {
  const [recomendados, setRecomendados] = useState([]);

  useEffect(() => {
    const cargarRecomendados = async () => {
      try {
        const res = await api.get('/productos');
        // Tomamos solo los primeros 4 productos para recomendarlos
        setRecomendados(res.data.slice(0, 4)); 
      } catch (error) {
        console.error("Error al cargar recomendados:", error);
      }
    };
    cargarRecomendados();
  }, []);

  // Función para arreglar la ruta de las imágenes
  const getImageUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/300x300?text=Sin+Imagen';
    if (img.startsWith('http')) return img;
    return `http://localhost:3000/img/${img}`;
  };

  return (
    <div className="home-container">
      {/* Sección Hero (Bienvenida) */}
      <section className="hero-section">
        <h2>Reparación y venta de dispositivos electrónicos con garantía.</h2>
        <p>Promovemos la economía circular dándole una segunda vida a la tecnología.</p>
        <div className="hero-buttons">
          <Link to="/reparacion" className="btn btn-primary">Solicitar Reparación</Link>
          <Link to="/catalogo" className="btn btn-secondary">Ver Catálogo Completo</Link>
        </div>
      </section>

      {/* Sección Catálogo de Recomendados */}
      <section className="recomendados-section">
        <h2>Catálogo de Recomendados</h2>
        
        <div className="products-grid">
          {recomendados.length > 0 ? (
            recomendados.map((producto) => (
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
                    <Link to="/catalogo" className="btn btn-small">Ver Detalles</Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', width: '100%' }}>Aún no hay productos en la base de datos.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;