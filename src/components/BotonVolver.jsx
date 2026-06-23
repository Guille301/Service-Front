import { useNavigate } from "react-router-dom";

// Boton de "volver" reutilizable: vuelve a la pantalla anterior dentro del
// historial del navegador. Se importa puntualmente en las pantallas que lo
// necesitan (no vive en el layout general).
const BotonVolver = () => {
    const navigate = useNavigate();

    return (
        <button type="button" className="boton-volver" onClick={() => navigate(-1)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path
                    fillRule="evenodd"
                    d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"
                />
            </svg>
            Volver
        </button>
    );
};

export default BotonVolver;
