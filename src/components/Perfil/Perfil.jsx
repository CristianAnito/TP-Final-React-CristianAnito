import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Perfil.css";

export const Perfil = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <section className="perfil-page">
      <div className="perfil-card">
        <h2>Mi perfil</h2>
        <p className="perfil-welcome">
          ¡Hola de nuevo, {user?.username || user?.email}!
        </p>
        {user?.username && <p className="perfil-role">{user.email}</p>}
        <p className="perfil-role">
          Rol: <span>{user?.rol}</span>
        </p>

        <button
          type="button"
          className="btn bg-delete primary"
          onClick={handleLogout}
        >
          Cerrar Sesión
        </button>
      </div>
    </section>
  );
};
