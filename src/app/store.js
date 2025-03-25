import { configureStore } from "@reduxjs/toolkit";
import clienteReducer from "../app/slices/clienteSlice"; // Importar el slice de cliente
import servicioReducer from "../app/slices/servicioSlice"; // Importar el slice de cliente


export const store = configureStore({
    reducer: {
        cliente: clienteReducer, // Agregar el slice de cliente al store
        servicios: servicioReducer, 

    },
});