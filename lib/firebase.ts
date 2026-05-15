// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "@firebase/auth";
import {getFirestore} from "@firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBxOfYN321QyenwC1rtZH243l0_ugnt7aI",
    authDomain: "conpec-dogs.firebaseapp.com",
    projectId: "conpec-dogs",
    storageBucket: "conpec-dogs.firebasestorage.app",
    messagingSenderId: "408450299725",
    appId: "1:408450299725:web:6948c29d19e1514494a904",
    measurementId: "G-259M6MZY9M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

 const auth = getAuth(app);
 const db = getFirestore(app);

 export {app, auth, db}