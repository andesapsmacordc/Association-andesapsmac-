// Firebase configuration
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAUUOrU6qVXS8M69khTWrBggr4rWYnUnPI",
  authDomain: "andesaps-mac.firebaseapp.com",
  projectId: "andesaps-mac",
  storageBucket: "andesaps-mac.appspot.com",
  messagingSenderId: "566440477459",
  appId: "1:566440477459:web:8f84b6e7d8653200c650e6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);