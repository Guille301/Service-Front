import { configureStore } from "@reduxjs/toolkit";
import servicioReducer from "../app/slices/servicioSlice";

export const store = configureStore({
    reducer: {
        servicios: servicioReducer,
    },
});