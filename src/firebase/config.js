import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCkSPNYf5UtcFklAyXg5McWj33OovskQjI",
  authDomain: "meu-portifolio-a9e1a.firebaseapp.com",
  projectId: "meu-portifolio-a9e1a",
  storageBucket: "meu-portifolio-a9e1a.firebasestorage.app",
  messagingSenderId: "232433069725",
  appId: "1:232433069725:web:0f44003873798611e9ae74",
  measurementId: "G-8SZ9Z8P3NM"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
