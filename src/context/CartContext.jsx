// src/context/CartContext.jsx

import {createContext, useContext, useEffect, useState} from "react";
import toast from "react-hot-toast";
const CartContext = createContext();
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import {db} from "../../firebase";

export const CartProvider = ({children}) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Guardar carrito en localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Agregar producto
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize &&
          item.selectedColor === product.selectedColor
      );

      if (existingProduct) {
        toast.success(`+1 ${product.name} agregado`);

        return prevCart.map((item) =>
          item.id === product.id &&
            item.selectedSize === product.selectedSize &&
            item.selectedColor === product.selectedColor
            ? {...item, quantity: item.quantity + 1}
            : item
        );
      }

      toast.success(`${product.name} agregado al carrito`);

      return [...prevCart, {...product, quantity: 1}];
    });
  };

  // Eliminar producto completo
  const removeFromCart = (productId) => {
    const product = cart.find(
      (item) => item.id === productId
    );

    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== productId)
    );

    if (product) {
      toast.error(`${product.name} eliminado`);
    }
  };

  // Aumentar cantidad
  const increaseQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId
          ? {...item, quantity: item.quantity + 1}
          : item
      )
    );
  };

  // Disminuir cantidad
  const decreaseQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? {...item, quantity: item.quantity - 1}
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Vaciar carrito
  const clearCart = () => {
    setCart([]);
    toast("Carrito vaciado");
  };

  // Realizar compra
  const createOrder = async () => {
    if (cart.length === 0) {
      toast.error("El carrito está vacío");
      return;
    }

    try {
      const order = {
        items: cart.map((item) => ({
          productId: item.id,
          name: item.name,
          sku: item.sku,
          price: item.price,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),
        totalItems,
        totalPrice,
        status: "pendiente",
        createdAt: serverTimestamp(),
      };

      const ordersRef = collection(db, "orders");

      const docRef = await addDoc(ordersRef, order);

      toast.success(`Compra realizada. Nº ${docRef.id}`);

      clearCart();

      return docRef.id;

    } catch (error) {
      console.error(error);
      toast.error("No se pudo registrar la compra");
      return null;
    }
  };

  // Cantidad total de productos
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Precio total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        createOrder,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook
export const useCart = () => {
  return useContext(CartContext);
};