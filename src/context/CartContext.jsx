import { createContext, useContext, useState } from "react";

// 1. Creamos el contexto
const CartContext = createContext();

// 2. Creamos el componente proveedor (Provider)
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Función para agregar al carrito
  const agregarAlCarrito = (producto) => {
    setCart((prevCart) => {
      // Verificamos si el producto ya existe en el carrito
      const existe = prevCart.find((item) => item.id === producto.id);

      if (existe) {
        // Si existe, incrementamos la cantidad
        return prevCart.map((item) =>
          item.id === producto.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Si no existe, lo agregamos con cantidad inicial de 1
        return [...prevCart, { ...producto, quantity: 1 }];
      }
    });
  };

  // Función para remover del carrito (opcional por ahora, pero útil tenerla lista)
  const removerDelCarrito = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Función para vaciar el carrito
  const vaciarCarrito = () => {
    setCart([]);
  };

  // Propiedad computada: Cantidad total de items (para el icono del carrito)
  const totalCantidad = cart.reduce((acc, item) => acc + item.quantity, 0);

  /// Propiedad computada: Total a pagar (precio * cantidad)
  const totalPrecio = cart.reduce((acc, item) => {
    // 1. Intentamos convertir a decimal
    const precio = parseFloat(item.precio);
    
    // 2. Verificamos: ¿Es un número válido?
    // Si 'precio' es NaN (Not a Number), usamos 0.
    const precioSeguro = isNaN(precio) ? 0 : precio;

    return acc + (precioSeguro * item.quantity);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        agregarAlCarrito,
        removerDelCarrito,
        vaciarCarrito,
        totalCantidad,
        totalPrecio
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 3. Hook personalizado para usar el contexto fácilmente
export const useCart = () => {
  return useContext(CartContext);
};