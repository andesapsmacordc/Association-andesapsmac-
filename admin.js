// ===============================
// ANDESAPS-MAC PROJECT SYSTEM
// FIREBASE CONNECTION
// ===============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 Firebase Config (WE WILL REPLACE LATER IF NEEDED)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// export database
export { db };

// ===============================
// CREATE PROJECT (SAVE TO FIRESTORE)
// ===============================

import { addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Save Project Function
window.createProject = async function () {

    const name = document.getElementById("name").value;
    const budget = document.getElementById("budget").value;

    if (!name || !budget) {
        alert("Tafadhali jaza fields zote.");
        return;
    }

    try {

        await addDoc(collection(db, "projects"), {
            name: name,
            budget: budget,
            status: "Active",
            progress: 0,
            createdAt: serverTimestamp()
        });

        alert("Project imehifadhiwa kikamilifu!");

        // clear form
        document.getElementById("name").value = "";
        document.getElementById("budget").value = "";

    } catch (error) {
        console.error(error);
        alert("Kuna kosa limetokea wakati wa kuhifadhi project.");
    }
};

// ===============================
// LIVE PROJECTS (REAL TIME READ)
// ===============================

import { onSnapshot, collection } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const tableBody = document.querySelector("tbody");

function loadProjects() {

    onSnapshot(collection(db, "projects"), (snapshot) => {

        let rows = "";

        snapshot.forEach((doc) => {

            let p = doc.data();

            rows += `
                <tr>
                    <td>${p.name}</td>
                    <td>General</td>
                    <td>--</td>
                    <td>${p.budget}</td>
                    <td><span style="color:green;">${p.status}</span></td>
                    <td>
                        <button onclick="alert('View coming soon')">View</button>
                        <button onclick="alert('Edit coming soon')">Edit</button>
                        <button onclick="alert('Delete coming soon')">Delete</button>
                    </td>
                </tr>
            `;

        });

        if (tableBody) {
            tableBody.innerHTML = rows;
        }

    });

}

// auto start
loadProjects();