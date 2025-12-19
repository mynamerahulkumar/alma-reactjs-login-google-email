// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBbE4B7yCT98NnrUlzMi9ZtpdNsKzYtuCY",
  authDomain: "almatestfirebaseauth.firebaseapp.com",
  projectId: "almatestfirebaseauth",
  storageBucket: "almatestfirebaseauth.firebasestorage.app",
  messagingSenderId: "452935591444",
  appId: "1:452935591444:web:0e09b3ce3842b64debe901",
  measurementId: "G-Y4RH5V38MM"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth();
export const db=getFirestore(app);
export default app;