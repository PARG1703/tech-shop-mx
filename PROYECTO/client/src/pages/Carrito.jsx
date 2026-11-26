import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

const Carrito = () => {
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarCarrito = async () => {
      try {
        const respuesta = await api.get('/carrito');
        setItems(respuesta.data);
        setCargando(false);
      } catch (error) {
        console.error("Error al cargar carrito:", error);
        setCargando(false);
      }
    };
    cargarCarrito();
  }, []);

  // Cálculo del total usando .reduce() (método funcional de JS)
  const total = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  const handleCheckout = () => {
    alert('¡Gracias por tu compra! (Simulación de pasarela de pago)');
  };

  if (cargando) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando carrito...</h2>;

  return (
    <div className="catalogo-container" style={{ maxWidth: '800px' }}>
      <div className="catalogo-header">
        <h2>Tu Carrito de Compras</h2>
      </div>

      <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#666', marginBottom: '1rem' }}>Tu carrito está vacío.</p>
            <Link to="/catalogo" className="btn btn-primary">Ir al Catálogo</Link>
          </div>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '1rem 0' }}>
                <div>
                  <h4 style={{ margin: 0, color: '#333' }}>{item.nombre}</h4>
                  <p style={{ margin: '0.2rem 0', color: '#666', fontSize: '0.9rem' }}>Cantidad: {item.cantidad}</p>
                </div>
                <div style={{ fontWeight: 'bold', color: '#2563eb' }}>
                  ${(item.precio * item.cantidad).toLocaleString('es-MX')}
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
              <h3 style={{ margin: 0 }}>Total:</h3>
              <h2 style={{ margin: 0, color: '#10b981' }}>${total.toLocaleString('es-MX')}</h2>
            </div>

            <button 
              onClick={handleCheckout}
              className="btn-submit" 
              style={{ marginTop: '1.5rem', background: '#10b981' }}
            >
              Proceder al Pago
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Carrito;