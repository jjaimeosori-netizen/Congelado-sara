// Guardo en variables el formulario y busca un elemento por su id

const formulario = document.getElementById("formulario-contactos");
const campos = formulario.querySelectorAll("input, textarea");
const campoTelefono = document.getElementById("telefono");
const aviso = document.getElementById("aviso");

// función para mostrar avisos al usuario
function mostrarAviso(texto, tipo) {
    aviso.textContent = texto;
    aviso.className = tipo;
}

// quitar la clase de error cuando el usuario empieza a escribir en un campo
campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
        campo.classList.remove("campo-vacio");
    });
});

// parte del código que valida el campo de teléfono para que solo acepte números
campoTelefono.addEventListener("input", function () {
    if (/\D/.test(campoTelefono.value)) {
        campoTelefono.value = campoTelefono.value.replace(/\D/g, "");
        mostrarAviso("En el teléfono solo se permiten números.", "error");
    }
});

// campos incompletos o con errores de validación
formulario.addEventListener("invalid", function (evento) {
    const campo = evento.target;

    evento.preventDefault();
    campo.classList.add("campo-vacio");

    // aqui si algun campo esta invalido el navegador te dispara invalid
    if (formulario.querySelector(":invalid") === campo) {
        campo.focus();

        if (campo.validity.valueMissing) {
            mostrarAviso("Debes completar todos los campos obligatorios.", "error");
        } else if (campo.validity.typeMismatch) {
            mostrarAviso("Ingresa un correo válido, por ejemplo: nombre@correo.com.", "error");
        } else {
            mostrarAviso("El teléfono debe tener exactamente 10 números.", "error");
        }
    }
}, true);

// envio del formulario (función que se ejecuta cuando el usuario hace clic en el botón de enviar)
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // que no haya campos vacíos funciona como una validación adicional, aunque el navegador ya hace la validación de campos requeridos
    let hayVacios = false;

    campos.forEach(function (campo) {
        const estaVacio = campo.value.trim() === "";
        campo.classList.toggle("campo-vacio", estaVacio);
        if (estaVacio) {
            hayVacios = true;
        }
    });

    if (hayVacios) {
        mostrarAviso("Debes completar todos los campos obligatorios.", "error");
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = campoTelefono.value;
    const correo = document.getElementById("correo").value.trim();
    const texto = document.getElementById("mensaje").value.trim();

    // validación del correo electrónico (debe contener un "@" y un ".")
    if (!correo.includes(".")) {
        mostrarAviso("Ingresa un correo válido, por ejemplo: nombre@correo.com.", "error");
        return;
    }

    // proceso de envío de datos (aquí solo se simula con un console.log, pero en un proyecto real se enviaría a un servidor)
    const datos = { nombre, telefono, correo, texto };
    console.log("Datos recibidos:", datos);

    // mensaje de éxito al usuario y reseteo del formulario
    mostrarAviso("¡Gracias, " + nombre + "! Tu mensaje fue enviado.", "exito");
    formulario.reset();
});
