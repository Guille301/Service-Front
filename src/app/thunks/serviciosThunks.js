import { createAsyncThunk } from '@reduxjs/toolkit';
import { ListarBelleza,ListarReparaciones,ListarMecanicos } from '../../Service/ServiciosApi';




//Listar belleza
export const fetchServiciosBelleza = createAsyncThunk(
  'servicios/fetchBelleza',
  async (_, { rejectWithValue }) => {
    try {
      return await ListarBelleza.listarBelleza();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//Listar reparaciones

export const fetchServiciosReparaciones = createAsyncThunk(
    'servicios/fetchReparaciones',
    async (_, { rejectWithValue }) => {
      try {
        return await ListarReparaciones.ListarReparaciones();
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

  //Listar mecanico

  export const fetchServiciosMecanicos = createAsyncThunk(
    'servicios/fetchMecanicos',
    async (_, { rejectWithValue }) => {
      try {
        return await ListarMecanicos.ListarMecanicos();
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

