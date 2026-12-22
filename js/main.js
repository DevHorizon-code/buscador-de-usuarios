import { obtenerUsuario } from "./api.js";
import { mostrarUsuario } from "./interfaz.js";

const usuario = document.getElementById("usuario-id");
const boton = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", async function() {
    const id = Number(usuario.value);

    if (!usuario.value.trim()) {
        resultado.textContent = "Escribe un ID";
        return;
    }

    if (id < 1 || id > 10 || !Number.isInteger(id)) {
        resultado.textContent = "Escribe un ID entre 1 y 10";
        return;
    }

    try {
        boton.disabled = true;
        resultado.textContent = "Buscando usuario...";

        const datos = await obtenerUsuario(id);

        mostrarUsuario(datos, resultado);

    } catch (error) {
        resultado.textContent = error.message;

    } finally {
        boton.disabled = false;
    }
});