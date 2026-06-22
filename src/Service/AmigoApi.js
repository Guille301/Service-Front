import { apiFetch } from "./apiConfig";

export const agregarAmigo = (clienteId, amigoId) =>
    apiFetch("/api/Amigo", { method: "POST", body: { clienteId, amigoId } });

export const eliminarAmigo = (id) => apiFetch(`/api/Amigo/${id}`, { method: "DELETE" });

export const listarAmigosPropios = (id) => apiFetch(`/api/Amigo/ListarAmigosPropios${id}`);

export const listarAmigosRecomendados = (id) => apiFetch(`/api/Amigo/ListarAmigosRecomendados${id}`);
