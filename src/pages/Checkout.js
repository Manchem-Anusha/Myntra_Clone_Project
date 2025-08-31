import { useMemo, useState, useEffect } from "react";
import { useAuth } from "../contexts/Authcontext";
import { getAllProducts } from "../utils/firestoreHelpers";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";


export default function Checkout() {
const { user, userData } = useAuth();
const [products, setProducts] = useState([]);
const navigate = useNavigate();


useEffect(() => { (async () => setProducts(await getAllProducts()))(); }, []);


const items = useMemo(() => {
const map = new Map(products.map((p) => [p.id, p]));
return (userData?.cart || []).map((c) => ({
...map.get(c.productId),
qty: c.qty,
productId: c.productId,
})).filter(Boolean);
}, [products, userData]);


const total = items.reduce((s, i) => s + i.price * i.qty, 0);


const pay = async () => {
// mock payment delay
await new Promise((r) => setTimeout(r, 1200));
if (user) {
await updateDoc(doc(db, "users", user.uid), { cart: [] });
}
alert("Payment successful (mock). Order placed!");
navigate("/");
};


return (
<div className="max-w-3xl mx-auto p-6 bg-white border rounded-2xl">
<h1 className="text-2xl font-bold mb-4">Checkout</h1>
<p className="mb-2">Items: {items.length}</p>
<p className="mb-4">Total: ₹{total}</p>
<button onClick={pay} className="bg-green-600 text-white px-5 py-2 rounded-xl">Pay (Mock)</button>
</div>
);
}