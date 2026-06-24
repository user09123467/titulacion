import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDGsP4LcKXSkiEFD2GLCJuiDh2FdoQiXbU",
  authDomain: "cbta197-ventas-organicas.firebaseapp.com",
  projectId: "cbta197-ventas-organicas",
  storageBucket: "cbta197-ventas-organicas.firebasestorage.app",
  messagingSenderId: "1044614920002",
  appId: "1:1044614920002:web:5a6fec537874fad9bcbadb"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);