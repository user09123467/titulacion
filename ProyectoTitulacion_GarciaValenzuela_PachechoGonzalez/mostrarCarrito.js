carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const lista = document.getElementById("lista");
const total = document.getElementById("total");

function mostrarCarrito(){

    lista.innerHTML = "";

    let suma = 0;

    carrito.forEach((producto, indice)=>{

        suma += producto.precio * producto.cantidad;

        lista.innerHTML += `

        <div class="producto">

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <h3>${producto.nombre}</h3>

            <p>Precio: $${producto.precio}</p>

            <p>Cantidad: ${producto.cantidad}</p>

            <button onclick="aumentar(${indice})">➕</button>

            <button onclick="disminuir(${indice})">➖</button>

            <button onclick="eliminar(${indice})">🗑️ Eliminar</button>

        </div>

        `;

    });

    total.innerHTML = "Total: $" + suma;

    localStorage.setItem("carrito", JSON.stringify(carrito));

}

window.aumentar = function(indice){

    carrito[indice].cantidad++;

    mostrarCarrito();

}

window.disminuir = function(indice){

    carrito[indice].cantidad--;

    if(carrito[indice].cantidad <= 0){

        carrito.splice(indice,1);

    }

    mostrarCarrito();

}

window.eliminar = function(indice){

    carrito.splice(indice,1);

    mostrarCarrito();

}

mostrarCarrito();

window.vaciar = function(){

    carrito = [];

    localStorage.removeItem("carrito");

    mostrarCarrito();

}

window.comprar = function(){

    alert("¡Gracias por tu compra!");

    carrito = [];

    localStorage.removeItem("carrito");

    mostrarCarrito();

}