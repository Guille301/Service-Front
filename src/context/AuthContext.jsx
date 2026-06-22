import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AltaCliente, login as loginClienteApi } from "../Service/ClienteApi";
import { altaPrestador, loginPrestador as loginPrestadorApi } from "../Service/PrestadorApi";
import { me } from "../Service/AuthApi";
import { getToken, setToken, clearToken } from "../Service/tokenStorage";

const AuthContext = createContext(null);

// Unica fuente de verdad de "quien esta usando la app" en todo el front. Las paginas
// no saben de tokens ni de localStorage: solo consumen useAuth().
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // {id, tipoUsuario, nombre, email}
    const [cargando, setCargando] = useState(true);

    // Al abrir la app, si hay un token guardado lo valida contra el backend (/api/Auth/Me)
    // en vez de confiar a ciegas en lo que haya en localStorage.
    useEffect(() => {
        const token = getToken();
        if (!token) {
            setCargando(false);
            return;
        }
        me()
            .then(setUser)
            .catch(() => clearToken())
            .finally(() => setCargando(false));
    }, []);

    const aplicarSesion = (sesion) => {
        setToken(sesion.accessToken);
        setUser({
            id: sesion.id,
            tipoUsuario: sesion.tipoUsuario,
            nombre: sesion.nombre,
            email: sesion.email,
        });
    };

    const loginComoCliente = async (email, contrasena) => {
        const sesion = await loginClienteApi(email, contrasena);
        aplicarSesion(sesion);
        return sesion;
    };

    const loginComoPrestador = async (email, contrasena) => {
        const sesion = await loginPrestadorApi(email, contrasena);
        aplicarSesion(sesion);
        return sesion;
    };

    const registrarCliente = async (...args) => {
        const sesion = await AltaCliente(...args);
        aplicarSesion(sesion);
        return sesion;
    };

    const registrarPrestador = async (dto) => {
        const sesion = await altaPrestador(dto);
        aplicarSesion(sesion);
        return sesion;
    };

    const logout = useCallback(() => {
        clearToken();
        setUser(null);
    }, []);

    const value = {
        user,
        cargando,
        isAuthenticated: Boolean(user),
        loginComoCliente,
        loginComoPrestador,
        registrarCliente,
        registrarPrestador,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return ctx;
}
