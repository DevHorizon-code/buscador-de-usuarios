const usuario = document.getElementById("usuario-id");
const boton = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", async function() {
    const id = Number(usuario.value);

    if (usuario.value.trim() === "") {
        resultado.textContent = "Escribe un ID"
        return;
    }
    if (id < 1 || id > 10) {
        resultado.textContent = "ID inválido"
        return;
    }

    resultado.innerHTML = ""
    resultado.textContent = `Buscando usuario ${id}`

    boton.disabled = true;
    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if (!respuesta.ok) {
            throw new Error("Error en la respuesta")
        }
        const datos = await respuesta.json();
        const tarjeta = document.createElement("div")
        tarjeta.classList.add("tarjeta");

        tarjeta.textContent =  `Nombre: ${datos.name}\n
        Correo: ${datos.email}\n
        Ciudad: ${datos.address.city}\n
        Teléfono: ${datos.phone}`;
        resultado.textContent = "";
        resultado.appendChild(tarjeta);

    } catch (error) {
        resultado.textContent = error.message;
    } finally {
        boton.disabled = false;
    }
})