import { useCart } from "../../context/CartContext";
import { Item } from "../Item/Item";

export const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  return (
    <Item {...item}>
      <button
        className="btn bg-delete primary"
        aria-label={`Eliminar ${item.title} del carrito`}
        onClick={() => removeItem(item.id)}
      >
        Eliminar
      </button>
    </Item>
  );
};