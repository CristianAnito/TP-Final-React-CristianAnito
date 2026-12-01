import { useEffect, useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import { FaEdit, FaSearch, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  deleteProduct,
  subscribeProducts,
} from "../../../services/productsService";
import { getFinalPrice } from "../../../utils/price";
import { Loader } from "../../Loader/Loader";
import "./AdminProductList.css";

const BotonAccion = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  background-color: transparent;
  border: 1px solid var(--border);
  border-radius: var(--r-sm, 6px);
  padding: 0.45rem 0.9rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const BotonEditar = styled(BotonAccion)`
  border-color: #ffc107;
  color: #ffc107;

  &:hover {
    background-color: #ffc107;
    color: #0b0d18;
  }
`;

const BotonEliminar = styled(BotonAccion)`
  border-color: var(--danger, #dc3545);
  color: var(--danger, #dc3545);

  &:hover:not(:disabled) {
    background-color: var(--danger, #dc3545);
    color: #ffffff;
  }
`;

export const AdminProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeProducts(
      (data) => {
        setProducts(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `¿Seguro que querés eliminar "${title}"?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    try {
      await deleteProduct(id);
    } catch (err) {
      alert(`Error al eliminar: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="admin-list-page">
      <header className="admin-list-header">
        <h2>Gestionar videojuegos</h2>
        <div className="admin-list-actions">
          <Link className="btn bg-primary" to="/admin/products/new">
            ➕ Cargar juego
          </Link>
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Volver al panel
          </Link>
        </div>
      </header>

      {loading && <Loader label="Cargando videojuegos..." />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && products.length > 0 && (
        <div className="admin-search-bar">
          <InputGroup>
            <InputGroup.Text className="search-icon-box" aria-hidden="true">
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              type="text"
              className="search-input"
              placeholder="Buscar videojuego por título..."
              aria-label="Buscar videojuego por título"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </div>
      )}

      {!loading && !error && !products.length && (
        <p className="admin-empty">
          No hay videojuegos cargados en Firestore todavía.
        </p>
      )}

      {!loading && products.length > 0 && (
        <div className="admin-products-grid">
          {products
            .filter((item) =>
              item.title?.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((item) => {
            const finalPrice = getFinalPrice({
              price: Number(item.price || 0),
              discountPercent: Number(item.discountPercent || 0),
            }).toFixed(2);

            return (
              <article className="admin-product-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="admin-product-img"
                />
                <div className="admin-product-info">
                  <h3>{item.title}</h3>
                  <p className="admin-product-meta">
                    {(item.genres || []).join(" · ")}
                  </p>
                  <p className="admin-product-price">
                    ${finalPrice}
                    {item.discountPercent > 0 && (
                      <span className="admin-discount">
                        {" "}
                        (-{item.discountPercent}%)
                      </span>
                    )}
                  </p>
                  <p className="admin-product-stock">
                    Stock: {item.stock ?? 0}
                  </p>
                </div>

                <div className="admin-product-buttons">
                  <BotonEditar
                    as={Link}
                    to={`/admin/products/edit/${item.id}`}
                    aria-label={`Editar ${item.title}`}
                  >
                    <FaEdit aria-hidden="true" />
                    Editar
                  </BotonEditar>
                  <BotonEliminar
                    type="button"
                    aria-label={`Eliminar ${item.title}`}
                    onClick={() => handleDelete(item.id, item.title)}
                    disabled={deletingId === item.id}
                  >
                    <FaTrash aria-hidden="true" />
                    {deletingId === item.id ? "Eliminando..." : "Eliminar"}
                  </BotonEliminar>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
