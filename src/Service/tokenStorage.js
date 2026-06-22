// Unica responsabilidad: leer/guardar/borrar el JWT en localStorage.
// No sabe nada de React ni de la forma del usuario: eso vive en AuthContext.
const TOKEN_KEY = "service_access_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
