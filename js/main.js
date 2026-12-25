import { obtenerUsuario } from "./api.js";
import { mostrarUsuario } from "./interfaz.js";

const usuario = document.getElementById("usuario-id");
const boton = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

// Comprueba que el ID sea un entero entre 1 y 10
function validarId(id) {
    return Number.isInteger(id) && id >= 1 && id <= 10;
}

function mostrarCargando() {
    resultado.textContent = "Buscando usuario..."
}

function mostrarError(mensaje) {
    resultado.textContent = mensaje
}

function manejarError(error) {
        if (error.name === "TypeError") {
            mostrarError("Problema de conexión. Revisa tu internet.")
        }else{
            mostrarError(error.message)
        }

}

boton.addEventListener("click", async function() {
    const id = Number(usuario.value);

    if (!usuario.value.trim()) {
        resultado.textContent = "Escribe un ID";
        return;
    }

    if (!validarId(id)) {
        resultado.textContent = "Escribe un ID entre 1 y 10";
        return;
    }

    try {
        boton.disabled = true;
        resultado.innerHTML = "";
        mostrarCargando()

        const datos = await obtenerUsuario(id);

        mostrarUsuario(datos, resultado);

    } catch (error) {
        manejarError(error);

    } finally {
        boton.disabled = false;
    }
});