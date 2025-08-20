import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC32XOmvdLCWbDrcQp1l7VNVoSX9URESBM",
  authDomain: "progwebfinal-4d19f.firebaseapp.com",
  projectId: "progwebfinal-4d19f",
  storageBucket: "progwebfinal-4d19f.firebasestorage.app",
  messagingSenderId: "530735421157",
  appId: "1:530735421157:web:2a7cce1f271f45331e660c",
  measurementId: "G-FH3DNHKBYG"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// User management functions using Firestore
export const loginUser = async (username, password) => {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('username', '==', username), where('password', '==', password));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        localStorage.setItem('currentUser', JSON.stringify({
            id: querySnapshot.docs[0].id,
            username: userData.username,
            firstName: userData.firstName,
            lastName: userData.lastName
        }));
        return true;
    }
    return false;
};

export const registerUser = async (userData) => {
    try {
        const usersRef = collection(db, 'users');
        const userDoc = await addDoc(usersRef, userData);
        return userDoc.id;
    } catch (error) {
        console.error("Error registering user:", error);
        return null;
    }
};

export const getCurrentUser = () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
};

export const logoutUser = () => {
    localStorage.removeItem('currentUser');
};
