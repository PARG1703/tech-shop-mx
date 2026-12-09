import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [usuario, setUsuario] = useState(null);
  const [rol, setRol] = useState(null); // <-- NUEVO ESTADO
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUsuario(localStorage.getItem('usuarioTechShop'));
    setRol(localStorage.getItem('rolTechShop')); // <-- LEEMOS EL ROL
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('usuarioTechShop');
    localStorage.removeItem('rolTechShop'); // <-- LIMPIAMOS EL ROL
    setUsuario(null);
    setRol(null);
    navigate('/');
    window.location.reload(); 
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h1>Tech Shop MX</h1>
        </Link>
        
        <nav className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {usuario ? (
            <>
            {/* BOTONES SOLO PARA ADMINS */}
      {rol === 'admin' && (
     <>
        <Link to="/admin" className="btn btn-primary" style={{ background: '#10b981', color: 'white' }}>
            Reparaciones
        </Link>
        <Link to="/admin/productos" className="btn btn-primary" style={{ background: '#764ba2', color: 'white' }}>
            Productos
        </Link>
        <Link to="/admin/personal" className="btn btn-primary" style={{ background: '#3b82f6', color: 'white' }}>
            Personal
        </Link>
        <Link to="/admin/compras" className="btn btn-primary" style={{ background: '#f59e0b', color: 'white' }}>
            Ventas
        </Link>
    </>
    )}
              
              <Link to="/perfil" className="btn btn-secondary" style={{ border: 'none' }}>
                Hola, {usuario}
              </Link>
              <Link to="/carrito" className="btn btn-primary">Ver Carrito</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ background: 'transparent', cursor: 'pointer' }}>
                Cerrar Sesión
              </button>
            </>
          ) : (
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