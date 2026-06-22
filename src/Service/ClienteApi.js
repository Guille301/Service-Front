// ClienteApi.js
import { apiFetch } from "./apiConfig";

export const mostrarPerfilCliente = (id) => apiFetch(`/api/Cliente/MostrarPerfilCliente${id}`);

export const editarCliente = (id, dto) => apiFetch(`/api/Cliente/EditarCliente${id}`, { method: "PUT", body: dto });

export const eliminarCliente = (id) => apiFetch(`/api/Cliente/EliminarCliente${id}`, { method: "DELETE" });

export const clienteBuscador = (criterio) =>
    apiFetch(`/api/Cliente/Cliente%20Buscador?criterio=${encodeURIComponent(criterio)}`);

// Alta cliente. Devuelve un TokenResponse ({accessToken, tipoUsuario, id, nombre, email, fotoPerfil}).
export const AltaCliente = (
    nombre,
    email,
    celular,
    sexo,
    ciudad,
    barrio,
    contrasena,
    fechaDeNacimiento,
    fotoPerfil
) => {
    if (!nombre || !email || !celular || !sexo || !ciudad || !barrio || !contrasena || !fechaDeNacimiento) {
        return Promise.reject(new Error("Todos los campos son obligatorios"));
    }

    return apiFetch("/api/Cliente/AltaCliente", {
        method: "POST",
        body: {
            nombre,
            email,
            celular,
            sexo,
            ciudad,
            barrio,
            contrasena,
            fechaDeNacimiento: new Date(fechaDeNacimiento).toISOString(),
            fotoPerfil: fotoPerfil || "",
        },
    });
};

// Login. Devuelve un TokenResponse o tira un Error con el mensaje del backend (401 si las credenciales son invalidas).
export const login = (email, contrasena) =>
    apiFetch("/api/Cliente/Login", { method: "POST", body: { email, contrasena } });