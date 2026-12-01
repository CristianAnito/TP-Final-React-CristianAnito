import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "./Dashboard.css";

export const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Panel de administración</h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="dashboard-actions">
        <h3>Acciones rápidas</h3>

        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            ➕ Cargar juego
          </Link>

          <Link to="/admin/products" className="action-card">
            ✏️ Editar / Eliminar juegos
          </Link>

          <Link to="/admin/orders" className="action-card">
            📦 Órdenes de compra
          </Link>
        </div>
      </section>

      <section className="dashboard-help">
        <h3>Ayuda</h3>
        <p>
          Desde este panel podés cargar nuevos videojuegos, editar o eliminar
          los existentes y revisar las órdenes de compra en tiempo real.
        </p>
      </section>
    </div>
  );
};
