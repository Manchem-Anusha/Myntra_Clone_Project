import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";


const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);


export function AuthProvider({ children }) {
const [user, setUser] = useState(null);
const [userData, setUserData] = useState({ cart: [], wishlist: [] });
const [loading, setLoading] = useState(true);


useEffect(() => {
const unsub = onAuthStateChanged(auth, async (u) => {
setUser(u);
if (u) {
const userRef = doc(db, "users", u.uid);
const snap = await getDoc(userRef);
if (!snap.exists()) {
await setDoc(userRef, { cart: [], wishlist: [] });
}
const unsubUser = onSnapshot(userRef, (s) => {
setUserData(s.data() || { cart: [], wishlist: [] });
});
setLoading(false);
return () => unsubUser();
} else {
setUserData({ cart: [], wishlist: [] });
setLoading(false);
}
});
return () => unsub();
}, []);


const logout = () => signOut(auth);


return (
<AuthContext.Provider value={{ user, userData, setUserData, logout }}>
{!loading && children}
</AuthContext.Provider>
);
}