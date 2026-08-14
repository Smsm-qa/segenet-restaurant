import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCktOoaQMLkcE_ISLGMoS9HxyB80iWHeTc",
  authDomain: "segenet-restaurant.firebaseapp.com",
  projectId: "segenet-restaurant",
  storageBucket: "segenet-restaurant.firebasestorage.app",
  messagingSenderId: "611454847185",
  appId: "1:611454847185:web:e65f80d6d5a771a8521df0",
  measurementId: "G-JZ6Q2PP4M4"
};

// التهيئة ومنع التكرار في Next.js
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };