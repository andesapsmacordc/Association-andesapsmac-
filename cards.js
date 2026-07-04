import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getFirestore,
collection,
onSnapshot,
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

// LOAD MEMBERS INTO SELECT
onSnapshot(collection(db,"members"), (snapshot)=>{

let select = document.getElementById("memberSelect");
select.innerHTML = "";

snapshot.forEach((docItem)=>{

let d = docItem.data();

let option = document.createElement("option");
option.value = docItem.id;
option.textContent = d.nom + " " + d.postNom;

select.appendChild(option);

});

});

// GENERATE CARD
document.getElementById("generateCardBtn").addEventListener("click", async ()=>{

let id = document.getElementById("memberSelect").value;

let ref = doc(db,"members",id);
let snap = await getDoc(ref);

if(snap.exists()){

let d = snap.data();

document.getElementById("c_nom").textContent = d.nom;
document.getElementById("c_postNom").textContent = d.postNom;
document.getElementById("c_prenom").textContent = d.prenom;
document.getElementById("c_fonction").textContent = d.fonction;
document.getElementById("c_province").textContent = d.province;
document.getElementById("c_id").textContent = id;
document.getElementById("qrcode").innerHTML = "";
new QRCode(document.getElementById("qrcode"), {
text: id,
width: 80,
height: 80
});
