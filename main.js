const addProductos = () => {
    const impuestoIVA = 1.21;

    //Solicitar la cantidad de productos a agregar
    let cantidadProductos = parseInt(prompt("¿Cuántos productos quieres agregar?"));
    while (isNaN(cantidadProductos) || cantidadProductos <= 0) {
        cantidadProductos = parseInt(prompt("Valor inválido. Ingresa un número válido de productos."));
    }

    //Solicitar informacion para cada producto
    let productos = [];
    for (let i = 0; i < cantidadProductos; i++) {
        //Nombre
        let nombreProducto = prompt(`Nombre del producto ${i + 1}`);
        while (!nombreProducto) {
            nombreProducto = prompt(`Nombre del producto ${i + 1} no puede estar vacío. Ingresa un nombre.`);
        }

        //Precio
        let precioBase = parseFloat(prompt(`Precio de ${nombreProducto}`));
        while (isNaN(precioBase) || precioBase <= 0) {
            precioBase = parseInt(prompt(`Valor inválido.\n Precio de ${nombreProducto}`));
        }

        //Si lleva impuesto IVA, calcularlo. Si no, el precio final sera el mismo que el precio base
        let calcularIVA = prompt(`¿${nombreProducto} lleva IVA? (si/no)`).toLowerCase();
        while (calcularIVA !== "si" && calcularIVA !== "no") {
            calcularIVA = prompt(`Respuesta inválida. Indica "si" o "no".\n¿${nombreProducto} lleva IVA? (si/no)`).toLowerCase();
        }

        //Guardar el producto
        productos.push({
            nombre: nombreProducto,
            precioBase: precioBase,
            iva: calcularIVA,
            precioVenta: (calcularIVA === "si") ? precioBase * impuestoIVA : precioBase
        });
    }

    //Mostrar los productos
    showProductos(productos);
};

const showProductos = (productos) => {
    console.log(productos);
}

addProductos()