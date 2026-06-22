import { apiFetch } from "./apiConfig";

export const mostrarContratadosPrestador = (id) =>
    apiFetch(`/api/ServicioContratado/Mostrar%20servicios%20contratados%20prestador${id}`);

export const mostrarContratadosCliente = (id) =>
    apiFetch(`/api/ServicioContratado/Mostrar%20servicios%20contratados%20cliente${id}`);

export const confirmarRealizacion = (id, dto) =>
    apiFetch(`/api/ServicioContratado/Confirmar%20realizacion%20del%20servicio${id}`, {
        method: "PUT",
        body: dto,
    });
