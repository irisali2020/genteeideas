import react from 'react';
import { useCart } from '../context/CartContext';

export default function Carrito() { 
  
  const { cart, vaciarCarrito, totalPrecio, totalCantidad } = useCart();

    return (
      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px',
      position: 'sticky', // Activa el comportamiento pegajoso
      top: '200px',        // Indica que se detenga a 20px del borde superior
      zIndex: 1000,       // Asegura que quede por encima de otros elementos si se cruzan
      maxHeight: '80vh',  // (Opcional) Si el carrito es muy largo, evita que se salga
      overflowY: 'auto'
       }}>

        {/* Ahora length funcionará porque viene del padre */}
        <h3>Tu Carrito ({totalCantidad})</h3>
        
        {cart.length === 0 ? (
          <p>El carrito está vacío</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                <p>{item.titulo} - Cantidad: {item.quantity}</p>                
              </li>
            ))}
          </ul>
        )}

        <h3>Total: ${totalPrecio.toFixed(2)}</h3>

       <button onClick={vaciarCarrito}>Vaciar Carrito</button>        
      
      </div>
    );
}

  const estilos = {
  card: { 
    border: '1px solid #dd0f0f', 
    backgroundColor: '#ffffff', // Forzamos fondo blanco para contraste
    borderRadius: '8px', 
    padding: '20px', 
    width: '250px', 
    boxShadow: '2px 2px 10px rgba(0,0,0,0.1)', 
    margin: '10px',
    textAlign: 'center'
  },
  titulo: { 
    fontSize: '1.5rem', 
    margin: '0 0 10px 0', 
    color: '#333333' // Color oscuro para el nombre
  },
  descripcion: {  
    fontSize: '1.1rem', // Un poco más pequeño que el nombre
    margin: '0 0 15px 0', 
    color: '#666666', // Color gris oscuro para que se diferencie
    fontWeight: 'bold' 
  },

  boton: { 
    backgroundColor: '#007bff', 
    color: 'white', 
    border: 'none', 
    padding: '10px', 
    borderRadius: '4px', 
    cursor: 'pointer',
    width: '100%' 
  }, 

    contenedorImagen: {
    marginTop: '40px', // Espacio superior para separarla de la lista
    textAlign: 'center', // Para centrar la imagen si es más pequeña que el contenedor
  },
  imagen: {
    maxWidth: '80%', // Ajusta el tamaño máximo para que no se salga de la pantalla
    height: 'auto', // Mantiene la proporción de la imagen
    borderRadius: '10px', // Opcional: bordes redondeados para la imagen
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)', // Opcional: una sombra para que destaque
  } 
};


 