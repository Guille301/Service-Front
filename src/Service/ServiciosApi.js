import { apiFetch, BASE_URL } from "./apiConfig";

// Alta de un servicio nuevo
export const altaServicio = (dto) => apiFetch("/api/Servicio", { method: "POST", body: dto });

export const editarServicio = (id, dto) => apiFetch(`/api/Servicio/${id}`, { method: "PUT", body: dto });

export const eliminarServicio = (id) => apiFetch(`/api/Servicio/${id}`, { method: "DELETE" });

// Filtro de busqueda de servicios (precioMinimo, precioMaximo, descripcion, zona)
export const filtroServicios = (filtros = {}) => {
    const params = new URLSearchParams();
    Object.entries(filtros).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            params.append(key, value);
        }
    });
    return apiFetch(`/api/Servicio/FiltroServicios?${params.toString()}`);
};

// Detalle completo de un servicio (descripcion, comentarios, prestador, etc.)
export const mostrarServicioCompleto = (id) =>
    apiFetch(`/api/Servicio/Mostrar%20todos%20los%20datos%20del%20servicio${id}`);


/*******************************LISTAR CARRUSELES FIJOS*****************************/


//Listar belleza

export const ListarBelleza = {
    async listarBelleza() {
      try {
        const endpoint = `${BASE_URL}/api/Servicio/ListarBelleza`;
        
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });
        
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        
        const data = await response.json();
        return data;
        
      } catch (error) {
        console.error('Error completo en listarBelleza:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        throw error;
      }
    }
  };


  //Listar reparaciones

  export const ListarReparaciones = {
    async ListarReparaciones() {
      try {
        const endpoint = `${BASE_URL}/api/Servicio/ListarReparaciones`;
        
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });
        
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        
        const data = await response.json();
        return data;
        
      } catch (error) {
        console.error('Error completo en listar reparaciones:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        throw error;
      }
    }
  };


  //Listar mecanicos


  export const ListarMecanicos = {
    async ListarMecanicos() {
      try {
        const endpoint = `${BASE_URL}/api/Servicio/ListarMecanico`;
        
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });
        
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        
        const data = await response.json();
        return data;
        
      } catch (error) {
        console.error('Error completo en listar mecanico:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        throw error;
      }
    }
  };
