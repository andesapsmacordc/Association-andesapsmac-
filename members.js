// ======================================================
// ANDESAPS-MAC MEMBERS SYSTEM (PRO VERSION)
// FIREBASE + CREATE + READ (LIVE)
// ======================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    serverTimestamp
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

// ================= TOAST SYSTEM =================
function toast(message, type = "success") {

    const t = document.createElement("div");

    t.innerText = message;

    t.style.position = "fixed";
    t.style.bottom = "20px";
    t.style.right = "20px";
    t.style.padding = "12px 18px";
    t.style.color = "white";
    t.style.borderRadius = "8px";
    t.style.zIndex = "9999";

    t.style.background = type === "success" ? "green" : "red";

    document.body.appendChild(t);

    setTimeout(() => t.remove(), 3000);
}

// ======================================================
// CREATE MEMBER
// ======================================================
window.addMember = async function () {

    const fullName = document.getElementById("fullName").value;
    const phone = document.getElementById("phone").value;
    const province = document.getElementById("province").value;
    const role = document.getElementById("role").value;

    if (!fullName || !phone || !province) {
        toast("Fill all fields", "error");
        return;
    }

    try {

        await addDoc(collection(db, "members"), {
            fullName,
            phone,
            province,
            role,
            createdAt: serverTimestamp()
        });

        toast("Member added successfully!");

        document.getElementById("fullName").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("province").value = "";

    } catch (e) {
        console.error(e);
        toast("Error adding member", "error");
    }
};

// ======================================================
// READ MEMBERS (LIVE)
// ======================================================
const table = document.getElementById("membersTable");

function loadMembers() {

    onSnapshot(collection(db, "members"), (snapshot) => {

        let rows = "";

        snapshot.forEach((doc) => {

            let m = doc.data();

            rows += `
                <tr>
                    <td>${m.fullName}</td>
                    <td>${m.phone}</td>
                    <td>${m.role}</td>
                </tr>
            `;
        });

        table.innerHTML = rows;

    });
}

// START SYSTEM
loadMembers();