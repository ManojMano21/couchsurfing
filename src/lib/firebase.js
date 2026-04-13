import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvYSdEXwVeuUHZaJxDydKnr3BM96LiYlk",
  authDomain: "couchsurfing-clone.firebaseapp.com",
  projectId: "couchsurfing-clone",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);