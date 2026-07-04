function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    // SIMPLE ADMIN (later tutaiunganisha Firebase Auth)
    const ADMIN_USER = "admin";
    const ADMIN_PASS = "12345";

    if (username === ADMIN_USER && password === ADMIN_PASS) {

        // save session
        localStorage.setItem("hatmel_admin", "true");

        window.location.href = "dashboard.html";

    } else {
        error.innerText = "Identifiants incorrects!";
    }
}import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword
} from "firebase/auth";

window.login = function () {

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {

      document.getElementById("msg").innerText = "Login successful";

      // redirect to dashboard
      window.location.href = "dashboard.html";

    })
    .catch((error) => {
      document.getElementById("msg").innerText = error.message;
    });

}