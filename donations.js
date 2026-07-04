import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getFirestore,
collection,
addDoc,
onSnapshot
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

// ADD DONATION
document.getElementById("addDonationBtn").addEventListener("click", async () => {

await addDoc(collection(db,"donations"), {

name: document.getElementById("name").value,
amount: document.getElementById("amount").value,
project: document.getElementById("project").value,
date: new Date()

});

alert("Donation enregistrée avec succès");

});

// LOAD DONATIONS LIVE
onSnapshot(collection(db,"donations"), (snapshot)=>{

let table = document.getElementById("donationsTable");
table.innerHTML = "";

snapshot.forEach((doc)=>{

let d = doc.data();

table.innerHTML += `
<tr>
<td>${d.name}</td>
<td>${d.amount}</td>
<td>${d.project}</td>
<td>${d.date?.toDate?.() || new Date()}</td>
</tr>
`;

});

});