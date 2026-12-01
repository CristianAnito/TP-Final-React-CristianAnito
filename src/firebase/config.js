// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDvhXqP1Q-6oAcWvnNshJ023h_AoXqLAlQ",
    authDomain: "mi-proyecto-react-a0223.firebaseapp.com",
    projectId: "mi-proyecto-react-a0223",
    storageBucket: "mi-proyecto-react-a0223.firebasestorage.app",
    messagingSenderId: "277569580150",
    appId: "1:277569580150:web:f1983986c87bab05538357"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };