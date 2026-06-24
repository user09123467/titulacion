function buscarProducto(){

let texto=document.getElementById("buscador").value.toLowerCase();

let productos=document.querySelectorAll(".producto");

productos.forEach(producto=>{

let nombre=producto.querySelector("h3").innerHTML.toLowerCase();

producto.style.display=nombre.includes(texto)?"block":"none";

});

}