// ClienteApi.js
const BASE_URL = "http://localhost:5136";
//Debo poner el local host que me aparezca en el swagger.

// Alta cliente
export const AltaCliente = async (
    nombre,
    email,
    celular,
    sexo,
    ciudad,
    barrio,
    contrasena,
    fechaDeNacimiento,
    fotoPerfil
) => {
    try {
        if (
            !nombre ||
            !email ||
            !celular ||
            !sexo ||
            !ciudad ||
            !barrio ||
            !contrasena ||
            !fechaDeNacimiento
        ) {
            return Promise.reject("Todos los campos son obligatorios");
        }

        // Construir el objeto que coincide con la estructura esperada por el backend
        const clienteData = {
            nombre: nombre,
            email: email,
            celular: celular,
            sexo: sexo,
            ciudad: ciudad,
            barrio: barrio,
            contrasena: contrasena,
            fechaDeNacimiento: new Date(fechaDeNacimiento).toISOString(), // Formato ISO
            fotoPerfil: fotoPerfil || "", // Si no se proporciona, se envía una cadena vacía
        };

        console.log(clienteData);
        // Enviar la solicitud al backend
        const response = await fetch(`${BASE_URL}/api/Cliente/AltaCliente`, {
            method: "POST",
            mode: 'cors', // ← Asegúrate de especificar el modo
            credentials: 'include', // ← Necesario para CORS con credenciales

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"

            },
            body: JSON.stringify(clienteData),
        });

        console.log("Status:", response.status);
        console.log("Headers:", [...response.headers.entries()]);


        
        if (response.status === 200 || response.status === 201) {
            console.log("Codigo 200");
            return response.json(); 
        } else if (response.status === 409) {
            console.log("Codigo 409")
            return Promise.reject("El cliente ya existe"); 
        } else {
            console.log("Errores en api")
            const errorData = await response.json();
            return Promise.reject(errorData.message || "Ha ocurrido un error");
        }
    } catch (error) {
        console.log("Error conexion")

        return Promise.reject("Error de conexión: " + error.message);
    }
};