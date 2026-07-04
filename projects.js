// ======================================================
// ANDESAPS-MAC PRO - PROJECTS SYSTEM (FULL VERSION)
// CREATE + READ + UPDATE + DELETE + TOAST NOTIFICATIONS
// ======================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    deleteDoc,
    doc,
    updateDoc,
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

// ======================================================
// TOAST NOTIFICATION SYSTEM
// ======================================================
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

    setTimeout(() => {
        t.remove();
    }, 3000);
}

// ======================================================
// CREATE PROJECT
// ======================================================
window.createProject = async function () {

    const name = document.getElementById("name").value;
    const budget = document.getElementById("budget").value;

    if (!name || !budget) {
        toast("Please fill all fields", "error");
        return;
    }

    try {

        await addDoc(collection(db, "projects"), {
            name,
            budget,
            status: "Active",
            progress: 0,
            createdAt: serverTimestamp()
        });

        toast("Project created successfully!");

        document.getElementById("name").value = "";
        document.getElementById("budget").value = "";

    } catch (e) {
        console.error(e);
        toast("Error creating project", "error");
    }
};

// ======================================================
// READ PROJECTS (LIVE)
// ======================================================
const tableBody = document.querySelector("tbody");

function loadProjects() {

    onSnapshot(collection(db, "projects"), (snapshot) => {

        let rows = "";

        snapshot.forEach((d) => {

            let p = d.data();

            rows += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.budget}</td>
                    <td><span>${p.status}</span></td>
                    <td>
                       <button class="btn btn-sm btn-warning"
onclick="editProject('${d.id}', '${p.name}', '${p.budget}', '${p.status}')">
Edit
</button>
                    </td>
                </tr>
            `;
        });

        if (tableBody) tableBody.innerHTML = rows;

    });
}

// ======================================================
// DELETE PROJECT (CONFIRMATION)
// ======================================================
window.deleteProject = async function (id) {

    if (!confirm("Are you sure you want to delete this project?")) return;

    try {

        await deleteDoc(doc(db, "projects", id));
        toast("Project deleted!");

    } catch (e) {
        console.error(e);
        toast("Delete failed", "error");
    }
};

// ======================================================
// EDIT PROJECT (SIMPLE PROMPT VERSION)
// ======================================================
window.editProject = async function (id, name, budget) {

    let newName = prompt("Edit project name", name);
    let newBudget = prompt("Edit budget", budget);

    if (!newName || !newBudget) return;

    try {

        await updateDoc(doc(db, "projects", id), {
            name: newName,
            budget: newBudget
        });

        toast("Project updated!");

    } catch (e) {
        console.error(e);
        toast("Update failed", "error");
    }
};

// AUTO START
loadProjects();
<!-- =========================
EDIT PROJECT MODAL (PRO)
========================= -->
<div class="modal fade" id="editModal" tabindex="-1">

  <div class="modal-dialog">

    <div class="modal-content">

      <div class="modal-header bg-success text-white">
        <h5 class="modal-title">✏️ Edit Project</h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
      </div>

      <div class="modal-body">

        <input id="editName" class="form-control mb-2" placeholder="Project Name">

        <input id="editBudget" class="form-control mb-2" placeholder="Budget">

        <select id="editStatus" class="form-control">
          <option>Active</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>

      </div>

      <div class="modal-footer">

        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>

        <button class="btn btn-success" onclick="saveEdit()">Save Changes</button>

      </div>

    </div>

  </div>

</div>