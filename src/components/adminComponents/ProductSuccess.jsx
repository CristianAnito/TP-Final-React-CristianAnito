import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="success-page">
      <div className="success-icon">✅</div>

      <h2>Juego cargado con éxito</h2>
      <p>ID de producto: {id}</p>
      <p>Podés cargar otro o volver al panel de administración.</p>

      <div className="success-actions">
        <Link className="btn bg-success primary" to="/admin/products/new">
          Cargar otro juego
        </Link>
        <Link className="btn btn-secondary" to="/admin/dashboard">
          Ir al panel
        </Link>
      </div>
    </section>
  );
};
