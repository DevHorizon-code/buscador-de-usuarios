export async function obtenerUsuario(id) {
    const respuesta = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!respuesta.ok) {
        throw new Error("No se pudo obtener el usuario");
    }

    return await respuesta.json();
}