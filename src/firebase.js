// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";        // ✅ Import Auth
import { getFirestore } from "firebase/firestore"; // ✅ Import Firestore
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAA1QltDrQwrJpLv000Jucbn92DP9mkNb4",
  authDomain: "midhackathon-f5752.firebaseapp.com",
  projectId: "midhackathon-f5752",
  storageBucket: "midhackathon-f5752.appspot.com",

  messagingSenderId: "636557102576",
  appId: "1:636557102576:web:9f16e8d1a70d935a7fe135",
  measurementId: "G-797C3M9F2E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

