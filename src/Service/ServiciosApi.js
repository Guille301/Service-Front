const BASE_URL = "http://localhost:5136";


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
