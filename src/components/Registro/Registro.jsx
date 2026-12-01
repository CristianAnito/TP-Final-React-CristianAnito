import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../Login/Login.css";

export const Registro = () => {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (user) {
    return (
      <Navigate
        to={user.rol === "admin" ? "/admin/dashboard" : "/"}
        replace
      />
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (username.trim().length < 2) {
      setError("El nombre de usuario debe tener al menos 2 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    try {
      await signup(email, password, username);
      navigate("/", { replace: true });
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
        );
        if (quiereLoguearse) {
          navigate("/admin/login");
        } else {
          navigate("/");
        }
      } else if (err.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres.");
      } else {
        setError(
          "Ocurrió un error al registrar el usuario. Verificá los datos e intentá nuevamente."
        );
        console.error("Error en el registro:", err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Crear una nueva cuenta</h2>

        <div className="form-group">
          <label htmlFor="reg-username">Nombre de usuario</label>
          <input
            id="reg-username"
            type="text"
            placeholder="Ej: CristianGamer"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Correo Electrónico</label>
          <input
            id="reg-email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-password">Contraseña</label>
          <input
            id="reg-password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-confirm-password">Confirmar contraseña</label>
          <input
            id="reg-confirm-password"
            type="password"
            placeholder="Repetí tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="login-error">{error}</p>}

        <button className="btn bg-primary" type="submit" disabled={loading}>
          {loading ? "Registrando..." : "Registrarse"}
        </button>

        <p className="login-register">
          ¿Ya tenés una cuenta? <Link to="/admin/login">Iniciá sesión</Link>
        </p>

        <Link className="login-back" to="/">
          Volver a la tienda
        </Link>
      </form>
    </section>
  );
};
