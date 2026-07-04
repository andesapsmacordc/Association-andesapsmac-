import { getStorage, ref, uploadBytes, getDownloadURL } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

import { getFirestore, addDoc, collection, serverTimestamp } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const storage = getStorage();
const db = getFirestore();

export async function uploadDocument(file, meta){

try {

const storageRef = ref(storage, "documents/" + file.name);

await uploadBytes(storageRef, file);

const url = await getDownloadURL(storageRef);

// save to firestore
await addDoc(collection(db, "documents"), {
title: meta.title,
category: meta.category,
department: meta.department,
access: meta.access,
url: url,
uploadedBy: meta.user,
createdAt: serverTimestamp()
});

alert("Document uploaded successfully!");

} catch (error) {
console.error(error);
}

}<input type="text" id="title" placeholder="Document Title">
<input type="file" id="file">

<button onclick="upload()">Upload</button>