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

import './App.css'; // Asegúrate de importar los estilos
function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reparacion" element={<Reparacion />} /> {/* <-- Agrega esta ruta */}
          <Route path="/registro" element={<Registro />} /> {/* <-- Agrega esto */}
          <Route path="/admin" element={<Admin />} /> {/* <-- Agrega esto */}
          <Route path="/perfil" element={<Perfil />} /> {/* <-- Agrega esto */}
          <Route path="/carrito" element={<Carrito />} /> {/* <-- Agrega esto */}
        </Routes>
      </main>
    </div>
  );
}

export default App; 
