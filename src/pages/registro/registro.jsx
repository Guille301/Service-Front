import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

const Register = () => {
    const navigate = useNavigate();
    const { isAuthenticated, registrarCliente, registrarPrestador } = useAuth();

    const [tipoUsuario, setTipoUsuario] = useState("cliente"); // "cliente" | "prestador"
    const [enviando, setEnviando] = useState(false);

    // Estado para los datos del formulario
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        celular: "",
        sexo: "",
        ciudad: "",
        barrio: "",
        descripcion: "",
        contrasena: "",
        confirmPassword: "",
        fechaDeNacimiento: "",
        fotoPerfil: null,
    });

    // Si ya hay una sesion valida, no tiene sentido mostrar el form de registro.
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    // Manejar cambios en los inputs
    const handleChange = (e) => {
        const { id, value, files } = e.target;
        setFormData({
            ...formData,
            [id]: files ? files[0] : value, // Manejar archivos (foto de perfil)
        });
    };

    // Manejar el envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validar que las contraseñas coincidan
        if (formData.contrasena !== formData.confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        if (tipoUsuario === "prestador" && !formData.descripcion.trim()) {
            alert("Contanos a que te dedicás (descripción)");
            return;
        }

        // El backend espera un string (url o base64) para fotoPerfil, no un File.
        const fotoPerfilBase64 = formData.fotoPerfil
            ? await new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onload = () => resolve(reader.result);
                  reader.onerror = reject;
                  reader.readAsDataURL(formData.fotoPerfil);
              })
            : "";

        setEnviando(true);
        try {
            if (tipoUsuario === "cliente") {
                // registrarCliente ya deja la sesion (token) guardada si sale bien.
                await registrarCliente(
                    formData.nombre,
                    formData.email,
                    formData.celular,
                    formData.sexo,
                    formData.ciudad,
                    formData.barrio,
                    formData.contrasena,
                    formData.fechaDeNacimiento,
                    fotoPerfilBase64
                );
            } else {
                await registrarPrestador({
                    nombre: formData.nombre,
                    email: formData.email,
                    contra: formData.contrasena,
                    celular: Number(formData.celular),
                    sexo: formData.sexo,
                    ciudad: formData.ciudad,
                    barrio: formData.barrio,
                    descripcion: formData.descripcion,
                    fechaDeNacimiento: new Date(formData.fechaDeNacimiento).toISOString(),
                    fotoPerfil: fotoPerfilBase64,
                });
            }
            navigate("/dashboard");
        } catch (error) {
            alert("Error al registrarse: " + (error.message || error));
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
            <div className="card p-4 shadow w-100" style={{ maxWidth: "30rem" }}>
                <BotonVolver />
                <h3 className="text-center mb-4">Registrarse</h3>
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
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="nombre" className="form-label">Nombre</label>
                        <input
                            type="text"
                            className="form-control"
                            id="nombre"
                            placeholder="Ingresa tu nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Correo Electrónico</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Ingresa tu correo"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="celular" className="form-label">Celular</label>
                        <input
                            type="tel"
                            className="form-control"
                            id="celular"
                            placeholder="Ingresa tu celular"
                            value={formData.celular}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="sexo" className="form-label">Sexo</label>
                        <select
                            className="form-select"
                            id="sexo"
                            value={formData.sexo}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Selecciona tu sexo</option>
                            <option value="male">Masculino</option>
                            <option value="female">Femenino</option>
                            <option value="other">Otro</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="ciudad" className="form-label">Ciudad</label>
                        <input
                            type="text"
                            className="form-control"
                            id="ciudad"
                            placeholder="Ingresa tu ciudad"
                            value={formData.ciudad}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="barrio" className="form-label">Barrio</label>
                        <input
                            type="text"
                            className="form-control"
                            id="barrio"
                            placeholder="Ingresa tu barrio"
                            value={formData.barrio}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {tipoUsuario === "prestador" && (
                        <div className="mb-3">
                            <label htmlFor="descripcion" className="form-label">¿A qué te dedicás?</label>
                            <textarea
                                className="form-control"
                                id="descripcion"
                                placeholder="Ej: Electricista con 10 años de experiencia"
                                value={formData.descripcion}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />
                            <div className="form-text text-end">{formData.descripcion.length}/100</div>
                        </div>
                    )}
                    <div className="mb-3">
                        <label htmlFor="contrasena" className="form-label">Contraseña</label>
                        <input
                            type="password"
                            className="form-control"
                            id="contrasena"
                            placeholder="Ingresa tu contraseña"
                            value={formData.contrasena}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirmar Contraseña</label>
                        <input
                            type="password"
                            className="form-control"
                            id="confirmPassword"
                            placeholder="Confirma tu contraseña"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fechaDeNacimiento" className="form-label">Fecha de Nacimiento</label>
                        <input
                            type="date"
                            className="form-control"
                            id="fechaDeNacimiento"
                            value={formData.fechaDeNacimiento}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fotoPerfil" className="form-label">Foto de Perfil</label>
                        <input
                            type="file"
                            className="form-control"
                            id="fotoPerfil"
                            accept="image/*"
                            onChange={handleChange}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
                        {enviando ? "Registrando..." : "Registrarse"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
