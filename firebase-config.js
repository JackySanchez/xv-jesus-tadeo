// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBHQFaxlQda_4-_OVj0pcYQdR1vZNlsBZE",
  authDomain: "xv-jesus-tadeo-bf3bb.firebaseapp.com",
  projectId: "xv-jesus-tadeo-bf3bb",
  storageBucket: "xv-jesus-tadeo-bf3bb.firebasestorage.app",
  messagingSenderId: "1006537991777",
  appId: "1:1006537991777:web:7b710c957b78c355f2ec20",
  measurementId: "G-D622R1DPD2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exponemos las funciones para que app.js pueda guardar y consultar
window.db = db;
window.collection = collection;
window.addDoc = addDoc;
window.doc = doc;
window.getDoc = getDoc;
window.setDoc = setDoc;
