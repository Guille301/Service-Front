import { apiFetch } from "./apiConfig";

export const buscar = (criterio) => apiFetch(`/api/Buscador?criterio=${encodeURIComponent(criterio)}`);
