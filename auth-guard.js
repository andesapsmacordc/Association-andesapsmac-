import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyAUUOrU6qVXS8M69khTWrBggr4rWYnUnPI",
authDomain: "andesaps-mac.firebaseapp.com",
projectId: "andesaps-mac",
storageBucket: "andesaps-mac.firebasestorage.app",
messagingSenderId: "566440477459",
appId: "1:566440477459:web:8f84b6e7d8653200c650e6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// PROTECT PAGE
onAuthStateChanged(auth, (user) => {

if (!user) {

// not logged in → redirect
window.location.href = "login.html";

} else {

console.log("USER AUTHORIZED:", user.email);

}

});