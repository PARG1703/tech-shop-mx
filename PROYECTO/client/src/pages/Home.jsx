import { Link } from 'react-router-dom';

const Home = () => {
  // Datos de prueba basados en tus productos reales
  const productosRecomendados = [
    {
      id: 1,
      nombre: 'OPPO Reno 8 - 5G',
      estado: 'Excelente Estado',
      descripcion: 'Smartphone Gamma Alta. Reacondicionado, 256GB, libre de fábrica.',
      precio: 5499,
      imagen: 'https://via.placeholder.com/300x300?text=OPPO+Reno+8' // Imagen temporal
    },
    {
      id: 2,
      nombre: 'SAMSUNG A56',
      estado: 'Excelente Estado',
      descripcion: 'Smartphone Gamma Media. Reacondicionado 128GB, libre de fábrica.',
      precio: 3499,
      imagen: 'https://via.placeholder.com/300x300?text=Samsung+A56' // Imagen temporal
    }
  ];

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
          {productosRecomendados.map((producto) => (
            <div key={producto.id} className="product-card">
              <img src={producto.imagen} alt={producto.nombre} className="product-image" />
              <div className="product-info">
                <h3>{producto.nombre}</h3>
                <span className="badge-estado">{producto.estado}</span>
                <p className="product-desc">{producto.descripcion}</p>
                <div className="product-footer">
                  <span className="product-price">${producto.precio}</span>
                  <button className="btn btn-small">Detalles</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;