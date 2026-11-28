let pedido = JSON.parse(sessionStorage.getItem("pedido")) || [];

function mostrarPedido() {
    let lista = document.getElementById("lista-pedido");
    let total = 0;

    lista.innerHTML = ""; //Borra contenido anteriror de lista

    if (pedido.length === 0) {
        lista.innerHTML = "<p>No hay productos en el pedido.</p>";
    }

    for (let i = 0; i < pedido.length; i++) { //continúa mientras queden productos por revisar.
        total = total + pedido[i].precio;
//Agrega contenido a lista sin borrar lo que ya se mostró
        lista.innerHTML += ` 
            <p>
                ${pedido[i].nombre} - $${pedido[i].precio.toLocaleString("es-CO")}
                <button onclick="eliminarProducto(${i})">Eliminar</button>
            </p>
        `;
    }

    document.getElementById("cantidad").textContent =
        "Productos seleccionados: " + pedido.length;

    document.getElementById("total").textContent =
        "Total: $" + total.toLocaleString("es-CO");
}

function eliminarProducto(indice) {
    pedido.splice(indice, 1);

    sessionStorage.setItem("pedido", JSON.stringify(pedido));
    mostrarPedido();
}

mostrarPedido();
// SIMULACIÓN DE PAGO
document.getElementById("btn-confirmar").addEventListener("click", function () {

    const metodo = document.getElementById("metodo-pago").value;
    const mensaje = document.getElementById("mensaje-pago");

    if (pedido.length === 0) {
        mensaje.textContent = "No tienes productos en tu pedido.";
        return;
    }

    if (metodo === "") {
        mensaje.textContent = "Por favor, selecciona un método de pago.";
        return;
    }

    mensaje.textContent =
        "¡Pedido confirmado! Método de pago: " + metodo +
        ". Pago simulado exitosamente.";

    pedido = [];
    sessionStorage.removeItem("pedido");

    mostrarPedido();
});
