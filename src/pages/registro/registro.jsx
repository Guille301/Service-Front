import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from "react-redux";
import { altaCliente } from "../../app/thunks/clienteThunks"; // Importar el thunk

const Register = () => {
    const dispatch = useDispatch();

    // Estado para los datos del formulario
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        celular: "",
        sexo: "",
        ciudad: "",
        barrio: "",
        contrasena: "",
        confirmPassword: "",
        fechaDeNacimiento: "",
        fotoPerfil: null,
    });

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

        // Llamar al thunk para dar de alta al cliente
        try {
            await dispatch(
                altaCliente(
                    formData.nombre,
                    formData.email,
                    formData.celular,
                    formData.sexo,
                    formData.ciudad,
                    formData.barrio,
                    formData.contrasena,
                    formData.fechaDeNacimiento,
                    formData.fotoPerfil
                )
            );
            alert("Cliente registrado exitosamente");
        } catch (error) {
            alert("Error al registrar el cliente: " + error);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
            <div className="card p-4 shadow w-100" style={{ maxWidth: "30rem" }}>
                <h3 className="text-center mb-4">Registrarse</h3>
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
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Registrarse</button>
                </form>
            </div>
        </div>
    );
};

export default Register;