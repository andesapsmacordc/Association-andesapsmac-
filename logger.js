import { getFirestore, collection, addDoc, serverTimestamp } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore();

export async function logAction(action, user, module, description, role){

try {

await addDoc(collection(db, "logs"), {
action,
user,
module,
description,
role,
timestamp: serverTimestamp()
});

console.log("LOG SAVED");

} catch (error) {
console.error("LOG ERROR:", error);
}

}