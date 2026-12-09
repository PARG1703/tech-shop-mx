import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Carrito = () => {
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarCarrito = async () => {
    try {
      const res = await api.get('/carrito');
      setItems(res.data);
    } catch (error) {
      console.error("Error al cargar carrito:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCarrito();
  }, []);

  const handleRemove = async (cartId) => {
    try {
      await api.delete(`/carrito/remove/${cartId}`);
      cargarCarrito(); // Recargar la lista
    } catch (error) {
      toast.error('Error al eliminar el producto');
    }
  };

  const handleCheckout = async () => {
try {
        await api.post('/carrito/checkout');
        toast.success('¡Compra realizada con éxito!');
        setItems([]); // Vaciar carrito visualmente
    } catch (error) {
        toast.error('Error al procesar la compra');
    }
    };

  const total = items.reduce((acc, item) => acc + (Number(item.precio) * 1), 0);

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
              <div key={item.cart_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '1rem 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <img 
                    src={item.imagen.startsWith('http') ? item.imagen : `http://localhost:3000/img/${item.imagen}`} 
                    alt={item.nombre} 
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} 
                  />
                  <div>
                    <h4 style={{ margin: 0, color: '#333' }}>{item.nombre}</h4>
                    <p style={{ margin: '0.2rem 0', color: '#666', fontSize: '0.9rem' }}>Cantidad: 1</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ fontWeight: 'bold', color: '#2563eb' }}>
                    ${Number(item.precio).toLocaleString('es-MX')}
                  </div>
                  <button onClick={() => handleRemove(item.cart_id)} style={{ color: '#ef4444', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.2rem' }}>❌</button>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
              <h3 style={{ margin: 0 }}>Total:</h3>
              <h2 style={{ margin: 0, color: '#10b981' }}>${total.toLocaleString('es-MX')}</h2>
            </div>

            <button onClick={handleCheckout} className="btn-submit" style={{ marginTop: '1.5rem', background: '#10b981' }}>
              Proceder al Pago
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Carrito;