import { getToken } from "./tokenStorage";

// URL base de la API FastAPI (Service-Python). Configurable via VITE_API_URL en .env
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Helper comun para pegarle a la API: hace fetch, manda el JWT si hay uno guardado,
// tira el body como JSON (si corresponde) y normaliza los errores para que los
// componentes puedan mostrar el mensaje que mando el backend.
export const apiFetch = async (path, { method = "GET", body } = {}) => {
    const token = getToken();
    const headers = {
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const response = await fetch(`${BASE_URL}${path}`, {
        method,
        mode: "cors",
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) {
        return null;
    }

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await response.json() : await response.text();

    if (!response.ok) {
        const mensaje =
            (data && (data.mensaje || data.detail)) || (typeof data === "string" ? data : "Ha ocurrido un error");
        const error = new Error(mensaje);
        error.status = response.status;
        throw error;
    }

    return data;
};
