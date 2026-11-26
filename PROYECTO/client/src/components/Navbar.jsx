import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  // Verificamos el estado de sesión al cargar el componente
  useEffect(() => {
    const userLogueado = localStorage.getItem('usuarioTechShop');
    if (userLogueado) {
      setUsuario(userLogueado);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuarioTechShop'); // Borramos la sesión
    setUsuario(null); // Actualizamos el estado visual
    navigate('/'); // Redirigimos al inicio
    window.location.reload(); // Recargamos para limpiar cualquier estado residual
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h1>Tech Shop MX</h1>
          <p>Tu tecnología en manos expertas</p>
        </Link>
        
        <nav className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {usuario ? (
            // Si hay usuario logueado
            <>
              <Link to="/perfil" className="btn btn-secondary" style={{ border: 'none' }}>
                Hola, {usuario}
              </Link>
              <Link to="/carrito" className="btn btn-primary">Ver Carrito</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ background: 'transparent', cursor: 'pointer' }}>
                Cerrar Sesión
              </button>
            </>
          ) : (
            // Si NO hay usuario logueado
            <>
              <Link to="/login" className="btn btn-secondary">Iniciar Sesión</Link>
              <Link to="/catalogo" className="btn btn-primary">Ver Catálogo</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;