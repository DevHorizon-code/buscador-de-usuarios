export function mostrarUsuario(usuario, resultado) {
    resultado.innerHTML = `
        <div class="tarjeta">
            <h2>${usuario.name}</h2>
            <p>Correo: ${usuario.email}</p>
            <p>Ciudad: ${usuario.address.city}</p>
            <p>Teléfono: ${usuario.phone}</p>
        </div>
    `;
}