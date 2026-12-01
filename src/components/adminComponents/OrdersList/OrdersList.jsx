import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { subscribeOrders } from "../../../services/ordersService";
import { Loader } from "../../Loader/Loader";
import "./OrdersList.css";

export const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeOrders(
      (data) => {
        setOrders(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "Recién generada";
    return timestamp.toDate().toLocaleString("es-AR");
  };

  return (
    <section className="orders-page">
      <header className="orders-header">
        <h2>Órdenes de compra</h2>
        <Link className="btn btn-secondary" to="/admin/dashboard">
          Volver al panel
        </Link>
      </header>

      {loading && <Loader label="Cargando órdenes..." />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && !orders.length && (
        <p className="orders-empty">Todavía no hay órdenes registradas.</p>
      )}

      {!loading && orders.length > 0 && (
        <div className="orders-grid">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-top">
                <div>
                  <span className="order-id">Orden #{order.id}</span>
                  {(order.username || order.userEmail) && (
                    <p className="order-date">
                      Cliente: {order.username || order.userEmail}
                    </p>
                  )}
                  <p className="order-date">{formatDate(order.createdAt)}</p>
                </div>
                <strong className="order-total">
                  Total: ${Number(order.total || 0).toFixed(2)}
                </strong>
              </div>

              <ul className="order-items">
                {(order.items || []).map((item, idx) => (
                  <li key={`${order.id}-${item.id || idx}`}>
                    <span>{item.title}</span>
                    <span>${Number(item.finalPrice ?? item.price ?? 0).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
