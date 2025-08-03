
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCrtdBp135uayXMp1YFFdA2rrUPi_7TY6I",
  authDomain: "volunteerportal-f7a31.firebaseapp.com",
  projectId: "volunteerportal-f7a31",
  storageBucket: "volunteerportal-f7a31.firebasestorage.app",
  messagingSenderId: "296994098734",
  appId: "1:296994098734:web:df3341b3f4bfd7535199bf",
  measurementId: "G-5EHMC8H7W6"
};

const app = initializeApp(firebaseConfig);


const db = getFirestore(app);

export { db };
