// ======================================================
// ANDESAPS-MAC - EXECUTIVE REPORTS SYSTEM
// FIREBASE ANALYTICS DASHBOARD
// ======================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
    getFirestore,
    collection,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ================= FIREBASE CONFIG =================
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ================= ELEMENTS =================
const totalProjectsEl = document.getElementById("totalProjects");
const totalMembersEl = document.getElementById("totalMembers");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpensesEl = document.getElementById("totalExpenses");

// ================= LOAD ALL DATA =================
function loadReports() {

    let income = 0;
    let expenses = 0;

    // PROJECTS
    onSnapshot(collection(db, "projects"), (snap) => {
        totalProjectsEl.innerText = snap.size;
    });

    // MEMBERS
    onSnapshot(collection(db, "members"), (snap) => {
        totalMembersEl.innerText = snap.size;
    });

    // FINANCE
    onSnapshot(collection(db, "transactions"), (snap) => {

        income = 0;
        expenses = 0;

        snap.forEach(doc => {

            let t = doc.data();

            if (t.type === "income") {
                income += Number(t.amount);
            } else {
                expenses += Number(t.amount);
            }

        });

        totalIncomeEl.innerText = income + " USD";
        totalExpensesEl.innerText = expenses + " USD";

    });

}

// START SYSTEM
loadReports();