import { createSlice } from "@reduxjs/toolkit";

export const clienteSlice = createSlice({
    name: "cliente",
    initialState: {
        clientes: [], // Lista de clientes registrados
        loading: false, // Estado de carga
        error: null, // Mensaje de error
    },
    reducers: {
        // Reducer para iniciar la carga
        altaClienteStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        // Reducer para manejar el éxito del alta
        altaClienteSuccess: (state, action) => {
            state.loading = false;
            state.clientes.push(action.payload); // Agregar el nuevo cliente a la lista
        },
        // Reducer para manejar errores
        altaClienteFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload; // Guardar el mensaje de error
        },
    },
});

// Exportar las acciones
export const { altaClienteStart, altaClienteSuccess, altaClienteFailure } = clienteSlice.actions;

// Exportar el reducer
export default clienteSlice.reducer;