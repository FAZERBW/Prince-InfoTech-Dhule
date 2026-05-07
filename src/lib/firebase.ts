import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDeqkdz0I_0bljbsguN-iOwjwnsBDdv2Sk",
  authDomain: "pitd-system-client-myclients.firebaseapp.com",
  databaseURL: "https://pitd-system-client-myclients-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pitd-system-client-myclients",
  storageBucket: "pitd-system-client-myclients.firebasestorage.app",
  messagingSenderId: "241579687031",
  appId: "1:241579687031:web:50126558c8520884ed1a72"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getDatabase(app);
