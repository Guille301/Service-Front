import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated, loginComoCliente, loginComoPrestador } = useAuth();
  const [tipoUsuario, setTipoUsuario] = useState("cliente"); // "cliente" | "prestador"
  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  // Si ya hay una sesion valida, no tiene sentido mostrar el form de login.
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      if (tipoUsuario === "cliente") {
        await loginComoCliente(email, contrasena);
      } else {
        await loginComoPrestador(email, contrasena);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "No se pudo iniciar sesión");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="card p-4 shadow w-100" style={{ maxWidth: "25rem" }}>
        <h3 className="text-center mb-4">Iniciar Sesión</h3>
        <div className="btn-group w-100 mb-4" role="group">
          <button
            type="button"
            className={`btn ${tipoUsuario === "cliente" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setTipoUsuario("cliente")}
          >
            Soy cliente
          </button>
          <button
            type="button"
            className={`btn ${tipoUsuario === "prestador" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setTipoUsuario("prestador")}
          >
            Soy prestador
          </button>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo Electrónico</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Ingresa tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Ingresa tu contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
        <p className="text-center mt-3">
          <Link to="/registrar">¿No tenés cuenta? Registrate</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
