const ANDESAPSMAC = {
  nom: "ANDESAPS-MAC",

  devise: "Travail - Solidarité - Développement - Paix",

  slogan: "Ensemble, nous développons les communautés et servons l'humanité.",

  vision: "Construire une communauté économiquement autonome, socialement solidaire, intellectuellement compétente et spirituellement responsable.",

  mission: "Promouvoir le développement économique, social, éducatif, agricole, environnemental et humanitaire.",

  couleurs: [
    "Vert",
    "Blanc",
    "Bleu",
    "Or"
  ],

  domaines: [
    "Agriculture",
    "Élevage",
    "Pêche",
    "Éducation",
    "Alphabétisation",
    "Formation Professionnelle",
    "Entrepreneuriat",
    "Santé",
    "Paix",
    "Action Humanitaire",
    "Environnement"
  ]
};

console.log("ANDESAPS-MAC chargé");
console.log(ANDESAPSMAC);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAwziNOR6OvmSKwhzOJBsjgzAj0zjepNWc",
  authDomain: "andesapsmac-52966.firebaseapp.com",
  projectId: "andesapsmac-52966",
  storageBucket: "andesapsmac-52966.firebasestorage.app",
  messagingSenderId: "504541347570",
  appId: "1:504541347570:web:327fbec4d7766ac6211a6b",
  measurementId: "G-2PM570JXL7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);