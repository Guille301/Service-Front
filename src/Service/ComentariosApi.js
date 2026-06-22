import { apiFetch } from "./apiConfig";

export const altaComentarioServicio = (dto) =>
    apiFetch("/api/Comentarios/alta-comentario-servicio", { method: "POST", body: dto });

export const eliminarComentarioServicio = (id) =>
    apiFetch(`/api/Comentarios/eliminar-comentario-servicio/${id}`, { method: "DELETE" });

export const editarComentarioServicio = (id, dto) =>
    apiFetch(`/api/Comentarios/editar-comentario-servicio/${id}`, { method: "PUT", body: dto });

export const altaComentarioPrestador = (dto) =>
    apiFetch("/api/Comentarios/alta-comentario-prestador", { method: "POST", body: dto });

export const eliminarComentarioPrestador = (id) =>
    apiFetch(`/api/Comentarios/eliminar-comentario-prestador/${id}`, { method: "DELETE" });

export const editarComentarioPrestador = (id, dto) =>
    apiFetch(`/api/Comentarios/editar-comentario-prestador/${id}`, { method: "PUT", body: dto });
