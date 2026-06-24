import { auth } from "./firebase-config.js";

import {

onAuthStateChanged,

signOut

}

from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

onAuthStateChanged(auth,(user)=>{

const contenedor=document.getElementById("usuario");

if(user){

contenedor.innerHTML=`

<div style="text-align:right;">

<img src="${user.photoURL}" width="45" style="border-radius:50%;">

<p><strong>${user.displayName}</strong></p>

<p>${user.email}</p>

<button id="cerrarSesion">

🚪 Cerrar sesión

</button>

</div>

`;

document.getElementById("cerrarSesion")

.addEventListener("click",()=>{

signOut(auth)

.then(()=>{

location.reload();

});

});

}

});