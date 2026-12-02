import { Producto } from "./classes/Producto.js";

const Producto = Producto.crear("Notebook", 1500, 10);

const estadoProducto = document.getElementByID("estado-producto");
const formCompra = document.getElementByID("form-compra");
const inputCantidad = document.getElementByID("cantidad");

function mostrarEstado() {
    infoProducto.textContent = `Producto: ${Producto.nombre} | Stock actual: ${Producto.stock}`;
}

mostrarEstado();

formVenta.addEventListener("submit", (event) => {
    event.preventDefault();

    const cantidad = Number(cantidadInput.value);
    const  ventaExsitosa = Producto.vender(cantidad);

    if (ventaExsitosa) {
        alert("Compra exitosa");
        mostrarEstado();
        cantidadInput.value = "";
    } else {
        alert("Stock Insuficiente");
}
});
