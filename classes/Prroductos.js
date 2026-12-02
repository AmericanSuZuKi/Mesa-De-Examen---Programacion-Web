export class Producto {
    #stock;
    #precio;

    constructor(nombre, precio, stock = 0) {
        this.nombre = nombre;
        this.precio = precio;
        this.#stock = stock >= 0 ? stock : 0;
    }

static crear (nombre, precio, stock) {
    return new Producto(nombre, precio, stock);
}

set precio(nuevoPrecio) {
    if (typeof nuevoPrecio !=="number" || number.isNaN(nuevoPrecio) || nuevoPrecio <=0) {
        console.error("Error: El Precio Debe Ser Mayor A 0.")
        return;
    }
}

get precio() {
    return this.#precio;
}

get stock() {
    return this.#stock;
}

vender(cantidad) {
    if (typeof cantidad !=="number" ||   Number.isNaN(cantidad) || cantidad <=0) {
        return false;
    }
if (this.#stock >= cantidad) {
    this.#stock -= cantidad;
    return true;
}
return false;

}}