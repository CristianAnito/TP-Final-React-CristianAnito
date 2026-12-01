import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import "./Nav.css";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();
  const totalItems = getTotalItems();

  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/cart">
            Carrito
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        </li>

        {user ? (
          <>
            {user.rol === "admin" && (
              <li>
                <Link to="/admin">Admin</Link>
              </li>
            )}
            <li>
              <Link to="/perfil">Mi perfil</Link>
            </li>
            <li className="nav-user">
              ¡Hola, {user.username || user.email}!
            </li>
            <li>
              <button
                type="button"
                className="nav-logout-btn"
                onClick={logout}
              >
                Cerrar sesión
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/admin/login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};
