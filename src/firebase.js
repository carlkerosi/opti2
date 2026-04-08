import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDtsrkNb2XlXTXS20dnlH-tYWgygdLnXKY',
  authDomain: 'optitracer.firebaseapp.com',
  projectId: 'optitracer',
  storageBucket: 'optitracer.firebasestorage.app',
  messagingSenderId: '1032975473299',
  appId: '1:1032975473299:web:c9ad6fbbd978db5eba4b66',
  measurementId: 'G-56WK13JVNX',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
