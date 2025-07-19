// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAs9lQsJis64vjeIKqOJCYU9hf5rDdjsLI",
    authDomain: "scic-test.firebaseapp.com",
    projectId: "scic-test",
    storageBucket: "scic-test.firebasestorage.app",
    messagingSenderId: "468070004710",
    appId: "1:468070004710:web:f837fa7a1068f354760827"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);