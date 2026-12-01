import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFinalPrice } from "../utils/price";
import { createOrder } from "../services/ordersService";
import { useAuth } from "./AuthContext";

/* -------------------------------------------------------------------------- */
/*                              CREAMOS CONTEXTO                              */
/* -------------------------------------------------------------------------- */
const CartContext = createContext();

/* -------------------------------------------------------------------------- */
/*                                 CUSTOM HOOK                                */
/* -------------------------------------------------------------------------- */
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};

/* -------------------------------------------------------------------------- */
/*                                  PROVEEDOR                                 */
/* -------------------------------------------------------------------------- */
export const CartProvider = ({ children }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  const isInCart = (item) => {
    const inCart = cart.some((element) => element.id === item.id);
    return inCart;
  };

  const addItem = (item) => {
    if (isInCart(item)) {
      alert("El producto ya existe en el carrito");
      return;
    }

    setCart([...cart, item]);
    alert("Producto agregado al carrito 🎉");
  };

  //Eliminar del carrito
  const removeItem = (id) => {
    const updatedCart = cart.filter((element) => element.id !== id);
    setCart(updatedCart);
    alert("Producto eliminado ✅");

  };

  //Vacia el carrito
  const clearCart = () => {
    setCart([]);
  };

  //Total de items en carrito (para este caso sin quantity)
  const getTotalItems = () => {
    return cart.length;
  };

  //Total a pagar
  const getCartTotal = () => {
    return cart.reduce((acc, element) => acc + getFinalPrice(element), 0);
  };

  //Checkout
  const checkout = async () => {
    if (!user) {
      alert("Debés iniciar sesión para finalizar tu compra.");
      navigate("/admin/login");
      return;
    }

    try {
      const orderItems = cart.map((element) => ({
        id: element.id,
        title: element.title,
        price: Number(element.price || 0),
        discountPercent: Number(element.discountPercent || 0),
        finalPrice: getFinalPrice(element),
      }));

      const orderId = await createOrder({
        userId: user.uid,
        userEmail: user.email,
        username: user.username || "",
        items: orderItems,
        total: getCartTotal(),
      });

      alert(`Su compra ha sido realizada 🎉 (Orden #${orderId})`);
      clearCart();
      navigate("/");
    } catch (error) {
      console.error("Error al procesar la compra:", error);
      alert("No se pudo registrar la orden de compra. Intentá nuevamente.");
    }
  };

  const values = {
    cart,
    addItem,
    clearCart,
    removeItem,
    getCartTotal,
    getTotalItems,
    checkout,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};