import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from 'firebase/analytics'

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBUAoMJJdEWtaCj3ntyibYvHAlbG54pAVo",
    authDomain: "rise-22794.firebaseapp.com",
    projectId: "rise-22794",
    storageBucket: "rise-22794.firebasestorage.app",
    messagingSenderId: "266530614530",
    appId: "1:266530614530:web:5b789c333147cd26f5261b",
    measurementId: "G-38STNZB073"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

// Initialize Analytics (only in browser)
if (typeof window !== 'undefined') {
    getAnalytics(app)
}

export default app

