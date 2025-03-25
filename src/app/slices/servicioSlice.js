import { createSlice } from '@reduxjs/toolkit';
import { fetchServiciosBelleza, fetchServiciosMecanicos, fetchServiciosReparaciones } from '../thunks/serviciosThunks';

const initialState = {
  belleza: [],
  reparaciones: [], 
  mecanico: [], 

  loading: false,
  error: null
};

const serviciosSlice = createSlice({
  name: 'servicios',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Belleza
      .addCase(fetchServiciosBelleza.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiciosBelleza.fulfilled, (state, action) => {
        state.loading = false;
        state.belleza = action.payload;
      })
      .addCase(fetchServiciosBelleza.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Reparaciones
      .addCase(fetchServiciosReparaciones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiciosReparaciones.fulfilled, (state, action) => {
        state.loading = false;
        state.reparaciones = action.payload;
      })
      .addCase(fetchServiciosReparaciones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      
      
      //Mecanico
      .addCase(fetchServiciosMecanicos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiciosMecanicos.fulfilled, (state, action) => {
        state.loading = false;
        state.mecanico = action.payload;
      })
      .addCase(fetchServiciosMecanicos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      
      
      
      
      
      
      
      
      
      
      ;
  }
});

export default serviciosSlice.reducer;