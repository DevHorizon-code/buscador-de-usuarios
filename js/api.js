export async function obtenerUsuario(id) {
    const respuesta = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!respuesta.ok) {
        if (respuesta.status === 404) {
                throw new Error("No se pudo obtener el usuario");
        }

        if (respuesta.status === 503) {
            throw new Error("Servicio temporalmente no disponible")
        }

        throw new Error("Error al consultar el servidor");
    }

    return await respuesta.json();
}