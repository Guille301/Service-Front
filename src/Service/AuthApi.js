import { apiFetch } from "./apiConfig";

// Valida el token guardado contra el backend y devuelve quien es ({id, tipoUsuario, nombre, email}).
// Tira un Error (status 401) si el token no existe, es invalido o expiro.
export const me = () => apiFetch("/api/Auth/Me");
