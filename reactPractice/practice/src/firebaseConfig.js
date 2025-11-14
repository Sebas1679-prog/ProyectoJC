
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore'; 
import { getAuth } from 'firebase/auth'; 
import { getStorage } from "firebase/storage";

//ConfiBase
const firebaseConfig = {
  apiKey: "AIzaSyAX7j9k97vxpQPNUUpdyJKF7O1eWaoPFpg",
  authDomain: "db-tester-1.firebaseapp.com",
  projectId: "db-tester-1",
  storageBucket: "db-tester-1.firebasestorage.app",
  messagingSenderId: "103671538551",
  appId: "1:103671538551:web:4625c69829b895aac7b772",
  measurementId: "G-RHK1HKS2N2"
};

const app = initializeApp(firebaseConfig);

//Servicios
export const db = getFirestore(app); 
export const auth = getAuth(app);   
export const storage = getStorage(app); 
