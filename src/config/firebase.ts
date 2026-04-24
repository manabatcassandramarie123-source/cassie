import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqWEq4mjrnAILBJatZnsdfSWIy_DQUsaQ",
  authDomain: "sigmaoil-d6e1b.firebaseapp.com",
  projectId: "sigmaoil-d6e1b",
  storageBucket: "sigmaoil-d6e1b.firebasestorage.app",
  messagingSenderId: "3759227382",
  appId: "1:3759227382:web:269e66fc274eebb3e4c7d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
