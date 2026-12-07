// Validacion del formulario de contacto (HU04)
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

// Muestra el mensaje de error y lleva el cursor al campo que falta
function mostrarError(texto, campo) {
    resultado.textContent = texto;
    resultado.className = "resultado error";
    document.getElementById(campo).focus();
}

formulario.addEventListener("submit", function (evento) {
    // Evita que la pagina se recargue
    evento.preventDefault();

    // Valores de los campos (trim quita los espacios en blanco)
    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let tipo = document.getElementById("tipo").value;
    let mensaje = document.getElementById("mensaje").value.trim();

    // Revisamos campo por campo
    if (nombre === "") {
        mostrarError("Ingresa tu nombre completo.", "nombre");
    } else if (correo === "") {
        mostrarError("Ingresa tu correo electrónico.", "correo");
    } else if (!correo.includes("@") || !correo.includes(".")) {
        mostrarError("El correo no es válido. Ejemplo: juan@correo.com", "correo");
    } else if (tipo === "") {
        mostrarError("Selecciona el tipo de usuario.", "tipo");
    } else if (mensaje === "") {
        mostrarError("Escribe tu consulta en el mensaje.", "mensaje");
    } else {
        // Si todo esta bien mostramos la confirmacion
        resultado.textContent = "¡Gracias, " + nombre + "! Tu consulta fue enviada. Te responderemos a " + correo + " en un máximo de 24 horas.";
        resultado.className = "resultado exito";
        formulario.reset();
    }
});
