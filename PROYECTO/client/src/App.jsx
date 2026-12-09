import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Catalogo from './pages/Catalogo';
import Reparacion from './pages/Reparacion';
import Registro from './pages/Registro';
import Admin from './pages/Admin'; 
import Perfil from './pages/Perfil';
import Carrito from './pages/Carrito'; 
import AdminProductos from './pages/AdminProductos';
import AdminPersonal from './pages/AdminPersonal';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from 'react-hot-toast';
import AdminCompras from './pages/AdminCompras';


import './App.css';

function App() {
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar />
      <main style={{ padding: '20px' }}>
        <Routes>
          {/* --- RUTAS PÚBLICAS --- */}
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/reparacion" element={<Reparacion />} />

          {/* --- RUTAS PROTEGIDAS (Solo logueados) --- */}
          <Route 
            path="/perfil" 
            element={
              <ProtectedRoute requireAdmin={false}>
                <Perfil />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/carrito" 
            element={
              <ProtectedRoute requireAdmin={false}>
                <Carrito />
              </ProtectedRoute>
            } 
          />

          {/* --- RUTAS EXCLUSIVAS DEL ADMINISTRADOR --- */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <Admin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/productos" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminProductos />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/personal" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminPersonal />
              </ProtectedRoute>
            } 
          />
          <Route path="/admin/compras" element={<ProtectedRoute requireAdmin={true}><AdminCompras /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;