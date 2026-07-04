import { app } from "./firebase-config.js";

import {

getFirestore

}

from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export const db = getFirestore(app);
import { app } from "./firebase-config.js";

import {
getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const db = getFirestore(app);

export { db };
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyAUUOrU6qVXS8M69khTWrBggr4rWYnUnPI",
authDomain: "andesaps-mac.firebaseapp.com",
projectId: "andesaps-mac",
storageBucket: "andesaps-mac.firebasestorage.app",
messagingSenderId: "566440477459",
appId: "1:566440477459:web:8f84b6e7d8653200c650e6",
measurementId: "G-KLSEP17WVS"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };