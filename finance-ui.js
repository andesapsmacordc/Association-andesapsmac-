import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, onSnapshot } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
apiKey: "YOUR_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let income = 0;
let expense = 0;

onSnapshot(collection(db,"transactions"), (snapshot)=>{

income = 0;
expense = 0;

snapshot.forEach(doc=>{
let t = doc.data();

if(t.type === "INCOME"){
income += Number(t.amount);
}else{
expense += Number(t.amount);
}

});

// UPDATE UI
document.getElementById("income").innerText = income;
document.getElementById("expense").innerText = expense;
document.getElementById("balance").innerText = income - expense;
updateChart(income, expense);
});
import Chart from "https://cdn.jsdelivr.net/npm/chart.js";

let chart;

function updateChart(income, expense){

const ctx = document.getElementById("financeChart");

if(chart){
chart.destroy();
}

chart = new Chart(ctx, {
type: "bar",
data: {
labels: ["Income", "Expense"],
datasets: [{
label: "Finance Overview",
data: [income, expense],
backgroundColor: ["green", "red"]
}]
}
});

}
import { jsPDF } from "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";

window.generateReport = function(){

const doc = new jsPDF();

doc.setFontSize(16);
doc.text("ANDESAPS-MAC FINANCIAL REPORT", 10, 10);

doc.setFontSize(12);

doc.text("Total Income: " + document.getElementById("income").innerText, 10, 30);
doc.text("Total Expense: " + document.getElementById("expense").innerText, 10, 40);
doc.text("Balance: " + document.getElementById("balance").innerText, 10, 50);

doc.text("Generated on: " + new Date().toLocaleString(), 10, 70);

doc.save("financial-report.pdf");

}
<input id="name" placeholder="Full Name">
<input id="email" placeholder="Email">
<input id="phone" placeholder="Phone">

<select id="department">
  <option value="finance">Finance</option>
  <option value="projets">Projets</option>
  <option value="communication">Communication</option>
</select>

<button onclick="add()">Add Member</button>