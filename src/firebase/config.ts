import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCb1R-_HGiZbpku7cuNKunlUk-oiUrOob8",
  authDomain: "studio-5499716194-bdcd2.firebaseapp.com",
  projectId: "studio-5499716194-bdcd2",
  storageBucket: "studio-5499716194-bdcd2.firebasestorage.app",
  messagingSenderId: "127247404345",
  appId: "1:127247404345:web:959810cf85fbe9c27aace8"
};

// Initialize Firebase for Next.js SSR compatibility
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const storage = getStorage(app);