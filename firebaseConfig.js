import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyDqzdwC_YCSwwDinfS6IwYZYHZW6Qk3FZk",
  authDomain: "crudfirebase-3e4a0.firebaseapp.com",
  databaseURL: "https://crudfirebase-3e4a0-default-rtdb.firebaseio.com",
  projectId: "crudfirebase-3e4a0",
  storageBucket: "crudfirebase-3e4a0.firebasestorage.app",
  messagingSenderId: "596400607371",
  appId: "1:596400607371:web:ac6d56801a14878108c48e",
  measurementId: "G-FFLNW5QBE5"
};

export const app = initializeApp(firebaseConfig);