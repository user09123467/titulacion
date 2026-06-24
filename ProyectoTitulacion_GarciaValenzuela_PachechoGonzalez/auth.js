import { auth } from "./firebase-config.js";

import {
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const provider = new GoogleAuthProvider();

const boton = document.getElementById("google");

boton.addEventListener("click", () => {

    signInWithPopup(auth, provider)

    .then((result) => {

        alert("Bienvenido " + result.user.displayName);

        console.log(result.user);

    })

    .catch((error) => {

        console.error(error);

        alert("Error al iniciar sesión.");

    });

});