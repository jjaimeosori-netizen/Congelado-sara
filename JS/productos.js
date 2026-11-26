
// Lista de productos de Congelados Sara
const productos = [
    {
        nombre: "Empanadas de maíz congeladas",
        descripcion: "Deliciosas empanadas de maíz, listas para preparar y disfrutar.",
        precio: 20000,
        imagen: "../IMG/empanadas-maiz.png"
    },
    {
        nombre: "Palitos de queso",
        descripcion: "Crujientes palitos rellenos de delicioso queso.",
        precio: 15000,
        imagen: "../IMG/palitos-queso.png"
    },
    {
        nombre: "Pizza",
        descripcion: "Pizza congelada, práctica, deliciosa y fácil de preparar.",
        precio: 25000,
        imagen: "../IMG/pizza.png"
    },
    {
        nombre: "Papa a la francesa",
        descripcion: "Papas seleccionadas, listas para freír y compartir.",
        precio: 18000,
        imagen: "../IMG/papas-francesas.png"
    },
    {
        nombre: "Papa criolla",
        descripcion: "Papa criolla seleccionada y lista para preparar.",
        precio: 12000,
        imagen: "../IMG/papa-criolla.png"
    },
    {
        nombre: "Empanadas",
        descripcion: "Empanadas deliciosas para cualquier ocasión.",
        precio: 10000,
        imagen: "../IMG/empanadas.png"
    },
    {
        nombre: "Yuca para fritar",
        descripcion: "Yuca seleccionada, lista para preparar.",
        precio: 18000,
        imagen: "../IMG/yuca.png"
    },
    {
        nombre: "Alitas BBQ",
        descripcion: "Deliciosas alitas de pollo con sabor a salsa BBQ.",
        precio: 20000,
        imagen: "../IMG/alitas-bbq.png"
    },
    {
        nombre: "Vegetales congelados",
        descripcion: "Vegetales seleccionados para acompañar tus comidas.",
        precio: 8000,
        imagen: "../IMG/vegetales.png"
    }
];

// Seleccionar el espacio donde aparecerán los productos
const catalogo = document.getElementById("catalogo-productos");

// Mostrar los productos en la página
productos.forEach(producto => {
    catalogo.innerHTML += `
        <article class="producto">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p><strong>Precio:</strong> $${producto.precio.toLocaleString("es-CO")}</p>
            <button type="button" onclick="agregarProducto('${producto.nombre}', ${producto.precio})">
                Seleccionar producto
            </button>
        </article>
    `;
});

function agregarProducto(nombre, precio) {
    let pedido = JSON.parse(sessionStorage.getItem("pedido")) || [];

    pedido.push({
        nombre: nombre,
        precio: precio
    });

    sessionStorage.setItem("pedido", JSON.stringify(pedido));

    alert("Producto agregado al pedido");
}

