import { db } from "./firebase.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Ajouter un membre
document.getElementById("saveBtn").addEventListener("click", async () => {

try {

await addDoc(collection(db, "members"), {

  cardNumber: document.getElementById("cardNumber").value,
  nom: document.getElementById("nom").value,
  postNom: document.getElementById("postNom").value,
  prenom: document.getElementById("prenom").value,
  fonction: document.getElementById("fonction").value,
  nationalite: document.getElementById("nationalite").value,
  dateNaissance: document.getElementById("dateNaissance").value,
  dateMission: document.getElementById("dateMission").value,
  dateExpiration: document.getElementById("dateExpiration").value,
  province: document.getElementById("province").value,
  statut: document.getElementById("statut").value

});

alert("Membre ajouté avec succès.");

loadMembers();

} catch(error){

alert(error.message);

}

});

// Charger les membres
async function loadMembers(){

const querySnapshot = await getDocs(collection(db,"members"));

const table = document.getElementById("membersTable");

table.innerHTML="";

querySnapshot.forEach((documento)=>{

const data=documento.data();

table.innerHTML += `
  <tr>
    <td>${data.cardNumber}</td>
    <td>${data.nom} ${data.postNom} ${data.prenom}</td>
    <td>${data.fonction}</td>
    <td>${data.province}</td>
    <td>${data.statut}</td>
    <td>
      <button onclick="editMember('${documento.id}')">Modifier</button>
      <button onclick="deleteMember('${documento.id}')">Supprimer</button>
    </td>
  </tr>
`;

});

}

loadMembers();

// Supprimer
window.deleteMember = async function(id){

if(confirm("Voulez-vous supprimer ce membre ?")){

await deleteDoc(doc(db,"members",id));

alert("Membre supprimé.");

loadMembers();

}

}

// Modifier
window.editMember = function(id){

alert("Fonction Modifier : " + id);

}