import { altaClienteStart, altaClienteSuccess, altaClienteFailure } from "../slices/clienteSlice";
import { AltaCliente } from "../../Service/ClienteApi"; // Importar el servicio de alta de cliente

export const altaCliente = (
    nombre,
    email,
    celular,
    sexo,
    ciudad,
    barrio,
    contrasena,
    fechaDeNacimiento,
    fotoPerfil
) => async (dispatch) => {
    dispatch(altaClienteStart()); // Iniciar la carga
    try {
        const cliente = await AltaCliente(
            nombre,
            email,
            celular,
            sexo,
            ciudad,
            barrio,
            contrasena,
            fechaDeNacimiento,
            fotoPerfil
        );
        dispatch(altaClienteSuccess(cliente)); // Alta exitosa
    } catch (error) {
        dispatch(altaClienteFailure(error.message)); // Manejar errores
    }
};