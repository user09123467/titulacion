let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

window.agregarProducto = function(id, nombre, precio, imagen){

    const existe = carrito.find(producto => producto.id === id);

    if(existe){

        existe.cantidad++;

    }else{

        carrito.push({
            id: id,
            nombre: nombre,
            precio: precio,
            imagen: imagen,
            cantidad: 1
        });

    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarContador();

    alert("Producto agregado al carrito");

}

function actualizarContador(){

    const contador = document.getElementById("contador");

    if(contador){

        let total = 0;

        carrito.forEach(producto => {

            total += producto.cantidad;

        });

        contador.innerText = total;

    }

}

window.vaciar = function(){

    carrito = [];

    localStorage.removeItem("carrito");

    actualizarContador();

    location.reload();

}

window.comprar = function(){

    alert("¡Gracias por tu compra!");

    carrito = [];

    localStorage.removeItem("carrito");

    location.reload();

}

actualizarContador();