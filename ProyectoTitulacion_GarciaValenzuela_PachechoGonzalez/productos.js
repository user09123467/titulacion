import { db } from "./firebase-config.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const contenedor = document.getElementById("productos");

async function cargar() {

    try {

        const consulta = await getDocs(collection(db, "productos"));

        console.log("Documentos encontrados:", consulta.size);

        consulta.forEach((doc) => {

            console.log(doc.data());

            const p = doc.data();

                contenedor.innerHTML += `
                <div class="producto">

                    <img src="${p.imagen}" alt="${p.nombre}">

                    <h3>${p.nombre}</h3>

                    <p>$${p.precio}</p>

                    <button onclick='agregarProducto(
                        "${doc.id}",
                        "${p.nombre}",
                        "${p.precio}",
                        "${p.imagen}" )'>
                        Agregar al carrito
                    </button>

                </div>
                `;


        });

    } catch(error){

        console.error(error);

    }

}

cargar();