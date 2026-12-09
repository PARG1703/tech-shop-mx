import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requireAdmin }) => {
  // Leemos el estado de la sesión
  const usuario = localStorage.getItem('usuarioTechShop');
  const rol = localStorage.getItem('rolTechShop');

  // Si no hay usuario, lo mandamos al login
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  // Si la ruta requiere ser admin y el rol no es admin, lo mandamos al inicio
  if (requireAdmin && rol !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // Si pasa las validaciones, mostramos el componente hijo
  return children;
};

export default ProtectedRoute;