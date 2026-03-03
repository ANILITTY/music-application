// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyB-QNCvlbL_La7ZSGexSPua2zs_rbGT7Hs",
//   authDomain: "innovators-hub-music-c1576.firebaseapp.com",
//   projectId: "innovators-hub-music-c1576",
//   storageBucket: "innovators-hub-music-c1576.firebasestorage.app",
//   messagingSenderId: "859011168397",
//   appId: "1:859011168397:web:97752bb4b69082f1b34ac4"
// };
// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqB_KQHYnDPBEjaSrvh35cESREgkDMbiQ",
  authDomain: "innovators-hub-music-5a01f.firebaseapp.com",
  projectId: "innovators-hub-music-5a01f",
  storageBucket: "innovators-hub-music-5a01f.firebasestorage.app",
  messagingSenderId: "89978238973",
  appId: "1:89978238973:web:8ed1a34dac15d726998b94"
};

// Initialize Firebase
// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)