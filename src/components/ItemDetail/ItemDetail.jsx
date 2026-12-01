import { useCart } from "../../context/CartContext";
import { Item } from "../Item/Item";
import "./ItemDetail.css";

export const ItemDetail = ({ item }) => {
  const { addItem } = useCart();

  return (
    <div className="detail-wrapper">
      <Item {...item}>
        <ul className="detail-meta">
          {item.stock !== undefined && (
            <li>
              <strong>Stock:</strong> {item.stock} disponibles
            </li>
          )}
          {item.developer && (
            <li>
              <strong>Desarrollador:</strong> {item.developer}
            </li>
          )}
          {item.publisher && (
            <li>
              <strong>Publisher:</strong> {item.publisher}
            </li>
          )}
          {item.releaseDate && (
            <li>
              <strong>Lanzamiento:</strong> {item.releaseDate}
            </li>
          )}
          {item.ageRating && (
            <li>
              <strong>Clasificación:</strong> {item.ageRating}
            </li>
          )}
        </ul>

        <button
          className="btn bg-primary primary"
          aria-label={`Agregar ${item.title} al carrito`}
          onClick={() => addItem(item)}
        >
          Agregar al carrito
        </button>
      </Item>
    </div>
  );
};
