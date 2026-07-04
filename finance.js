import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getFirestore,
collection,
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

// TOTAL DONATIONS + AMOUNT
onSnapshot(collection(db,"donations"), (snapshot)=>{

let total = 0;
let amount = 0;

snapshot.forEach((doc)=>{

let d = doc.data();

total++;
amount += Number(d.amount || 0);

});

document.getElementById("totalDonations").textContent = total;
document.getElementById("totalAmount").textContent = "$" + amount;

});

// MEMBERS COUNT
onSnapshot(collection(db,"members"), (snapshot)=>{

document.getElementById("membersCount").textContent = snapshot.size;

});

// PROJECTS COUNT
onSnapshot(collection(db,"projects"), (snapshot)=>{

document.getElementById("projectsCount").textContent = snapshot.size;

});
import { getFirestore, collection, addDoc, onSnapshot, serverTimestamp } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore();

// ➕ ADD TRANSACTION
export async function addTransaction(data){

await addDoc(collection(db, "transactions"), {
...data,
createdAt: serverTimestamp()
});

alert("Transaction saved!");

}

// 📊 LIVE FINANCIAL DASHBOARD
export function listenFinance(callback){

onSnapshot(collection(db, "transactions"), (snapshot)=>{

let income = 0;
let expense = 0;

let list = [];

snapshot.forEach(doc=>{
const t = doc.data();

list.push({ id: doc.id, ...t });

if(t.type === "INCOME"){
income += Number(t.amount);
}else{
expense += Number(t.amount);
}

});

callback({
income,
expense,
balance: income - expense,
transactions: list
});

});

}
<input id="amount" placeholder="Amount">
<select id="type">
  <option value="INCOME">Income</option>
  <option value="EXPENSE">Expense</option>
</select>

<button onclick="save()">Save Transaction</button>