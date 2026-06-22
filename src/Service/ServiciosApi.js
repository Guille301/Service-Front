import { apiFetch } from "./apiConfig";

// Alta de un servicio nuevo
export const altaServicio = (dto) => apiFetch("/api/Servicio", { method: "POST", body: dto });

export const editarServicio = (id, dto) => apiFetch(`/api/Servicio/${id}`, { method: "PUT", body: dto });

export const eliminarServicio = (id) => apiFetch(`/api/Servicio/${id}`, { method: "DELETE" });

// Filtro de busqueda de servicios (precioMinimo, precioMaximo, descripcion, zona)
export const filtroServicios = (filtros = {}) => {
    const params = new URLSearchParams();
    Object.entries(filtros).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            params.append(key, value);
        }
    });
    return apiFetch(`/api/Servicio/FiltroServicios?${params.toString()}`);
};

// Detalle completo de un servicio (descripcion, comentarios, prestador, etc.)
export const mostrarServicioCompleto = (id) =>
    apiFetch(`/api/Servicio/Mostrar%20todos%20los%20datos%20del%20servicio${id}`);
