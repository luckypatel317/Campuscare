// // import { initializeApp } from "firebase/app";

// import { getAuth } from "firebase/auth";

// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyA8QzlvYRS4X7cm28TuEIqeeOIZycAbnCE",
//   authDomain: "campuscare-1978e.firebaseapp.com",
//   projectId: "campuscare-1978e",
//   storageBucket: "campuscare-1978e.firebasestorage.app",
//   messagingSenderId: "1044294274503",
//   appId: "1:1044294274503:web:3fe898cb7a1f0fc7f39de2"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);

// export const db = getFirestore(app); 
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
 import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDWGk9ktIjygWF1Nmmv7EaoQPVfvzQPCUU",
  authDomain: "campuscare-4161d.firebaseapp.com",
  projectId: "campuscare-4161d",
  storageBucket: "campuscare-4161d.firebasestorage.app",
  messagingSenderId: "920160993419",
  appId: "1:920160993419:web:0d4b028bda6b021269948e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const db = getFirestore(app);