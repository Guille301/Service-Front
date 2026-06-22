import { apiFetch } from "./apiConfig";

// Devuelve un TokenResponse ({accessToken, tipoUsuario, id, nombre, email, fotoPerfil}).
export const altaPrestador = (dto) => apiFetch("/api/Prestador", { method: "POST", body: dto });

// Devuelve un TokenResponse o tira un Error con el mensaje del backend (401 si las credenciales son invalidas).
export const loginPrestador = (email, contra) =>
    apiFetch("/api/Prestador/Login", { method: "POST", body: { email, contra } });

export const listarPrestadorBuscador = () => apiFetch("/api/Prestador/PrestadorBuscador");

export const editarPrestador = (id, dto) => apiFetch(`/api/Prestador/${id}`, { method: "PUT", body: dto });

export const eliminarPrestador = (id) => apiFetch(`/api/Prestador/${id}`, { method: "DELETE" });

export const mostrarPerfilPrestador = (id) => apiFetch(`/api/Prestador/MostrarPerfil${id}`);
