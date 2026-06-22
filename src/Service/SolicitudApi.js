import { apiFetch } from "./apiConfig";

export const altaSolicitud = (dto) => apiFetch("/api/Solicitud", { method: "POST", body: dto });

export const eliminarSolicitud = (id) => apiFetch(`/api/Solicitud/${id}`, { method: "DELETE" });

export const mostrarSolicitudesDelPrestador = (idPrestador) =>
    apiFetch(`/api/Solicitud/Mostrar%20solicitudes%20del%20prestador?idPrestador=${idPrestador}`);

export const aprobarSolicitud = (id, dto) =>
    apiFetch(`/api/Solicitud/Aprobar%20solicitud${id}`, { method: "PUT", body: dto });
