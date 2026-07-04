import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getFirestore,
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyAUUOrU6qVXS8M69khTWrBggr4rWYnUnPI",
authDomain: "andesaps-mac.firebaseapp.com",
projectId: "andesaps-mac",
storageBucket: "andesaps-mac.firebasestorage.app",
messagingSenderId: "566440477459",
appId: "1:566440477459:web:8f84b6e7d8653200c650e6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// GET ID FROM URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const box = document.getElementById("resultBox");

async function verify(){

if(!id){
box.innerHTML = "<h3 style='color:red;'>ID manquant</h3>";
return;
}

const ref = doc(db,"members",id);
const snap = await getDoc(ref);

if(snap.exists()){

const d = snap.data();

box.innerHTML = `
<h3 style="color:green;">✔ CARTE VALIDE</h3>
<p><b>Nom:</b> ${d.nom}</p>
<p><b>Post-Nom:</b> ${d.postNom}</p>
<p><b>Prénom:</b> ${d.prenom}</p>
<p><b>Fonction:</b> ${d.fonction}</p>
<p><b>Province:</b> ${d.province}</p>
`;

} else {

box.innerHTML = `
<h3 style="color:red;">❌ CARTE INVALID</h3>
<p>Ce membre n'existe pas dans le système</p>
`;

}

}

verify();