// ===============================
// ANDESAPS-MAC PRO DASHBOARD
// Firebase Connection
// ===============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getFirestore,
collection,
onSnapshot
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {

apiKey: "AIzaSyAUUOrU6qVXS8M69khTWrBggr4rWYnUnPI",

authDomain: "andesaps-mac.firebaseapp.com",

projectId: "andesaps-mac",

storageBucket: "andesaps-mac.firebasestorage.app",

messagingSenderId: "566440477459",

appId: "1:566440477459:web:8f84b6e7d8653200c650e6"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
const db = getFirestore(app);

// ===============================
// LIVE DASHBOARD COUNTERS
// ===============================

// Members
onSnapshot(collection(db,"members"),(snapshot)=>{

document.getElementById("membersCount").textContent=snapshot.size;

});

// Donations
onSnapshot(collection(db,"donations"),(snapshot)=>{

document.getElementById("donationsCount").textContent=snapshot.size;

});

// Projects
onSnapshot(collection(db,"projects"),(snapshot)=>{

document.getElementById("projectsCount").textContent=snapshot.size;

});

// Documents
onSnapshot(collection(db,"documents"),(snapshot)=>{

document.getElementById("documentsCount").textContent=snapshot.size;

});

console.log("ANDESAPS-MAC PRO Dashboard Connected Successfully.");