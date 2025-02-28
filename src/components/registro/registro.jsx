import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="card p-4 shadow w-100" style={{ maxWidth: "30rem" }}>
        <h3 className="text-center mb-4">Registrarse</h3>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Nombre</label>
            <input type="text" className="form-control" id="name" placeholder="Ingresa tu nombre" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo Electrónico</label>
            <input type="email" className="form-control" id="email" placeholder="Ingresa tu correo" required />
          </div>
          <div className="mb-3">
            <label htmlFor="phone" className="form-label">Celular</label>
            <input type="tel" className="form-control" id="phone" placeholder="Ingresa tu celular" required />
          </div>
          <div className="mb-3">
            <label htmlFor="gender" className="form-label">Sexo</label>
            <select className="form-select" id="gender" required>
              <option value="">Selecciona tu sexo</option>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
              <option value="other">Otro</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="city" className="form-label">Ciudad</label>
            <input type="text" className="form-control" id="city" placeholder="Ingresa tu ciudad" required />
          </div>
          <div className="mb-3">
            <label htmlFor="neighborhood" className="form-label">Barrio</label>
            <input type="text" className="form-control" id="neighborhood" placeholder="Ingresa tu barrio" required />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input type="password" className="form-control" id="password" placeholder="Ingresa tu contraseña" required />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirmar Contraseña</label>
            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirma tu contraseña" required />
          </div>
          <div className="mb-3">
            <label htmlFor="birthdate" className="form-label">Fecha de Nacimiento</label>
            <input type="date" className="form-control" id="birthdate" required />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Descripción</label>
            <textarea className="form-control" id="description" rows="3" placeholder="Cuéntanos sobre ti"></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Registrarse</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
