import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";


export default function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


const login = async () => {
try {
await signInWithEmailAndPassword(auth, email, password);
navigate("/");
} catch (e) {
alert(e.message);
}
};


return (
<div className="max-w-sm mx-auto p-6 bg-white border rounded-2xl mt-10">
<h2 className="text-xl font-semibold mb-4">Login</h2>
<input className="w-full border p-2 rounded mb-2" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
<input className="w-full border p-2 rounded mb-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
<button onClick={login} className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
<p className="mt-3 text-sm">New user? <Link to="/signup" className="text-blue-600">Create account</Link></p>
</div>
);
}


// File: src/pages/Signup.js
import { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";


export default function Signup() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


const signup = async () => {
try {
const res = await createUserWithEmailAndPassword(auth, email, password);
await setDoc(doc(db, "users", res.user.uid), { cart: [], wishlist: [] });
navigate("/");
} catch (e) {
alert(e.message);
}
};


return (
<div className="max-w-sm mx-auto p-6 bg-white border rounded-2xl mt-10">
<h2 className="text-xl font-semibold mb-4">Sign Up</h2>
<input className="w-full border p-2 rounded mb-2" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
<input className="w-full border p-2 rounded mb-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
<button onClick={signup} className="w-full bg-green-600 text-white py-2 rounded">Create Account</button>
</div>
);
}