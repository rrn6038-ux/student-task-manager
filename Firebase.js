import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDtjlUrGwrkE03IAHiLsnP4K5Xp08fNXCQ",
  authDomain: "task-app-36946.firebaseapp.com",
  projectId: "task-app-36946",
  StorageBucket: "task-app-36946.firebasestorage.app",
  messagingSenderId: "113303779796",
  appId: "1:113303779796:web:8bd0e285338809f4f37e41",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);