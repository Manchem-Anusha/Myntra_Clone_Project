import { useEffect, useState } from "react";
export default function Wishlist() {
const { user, userData } = useAuth();
const [items, setItems] = useState([]);


useEffect(() => {
(async () => {
const all = await getAllProducts();
const ids = (userData?.wishlist || []).map((i) => i.productId);
setItems(all.filter((p) => ids.includes(p.id)));
})();
}, [userData]);


const handleRemove = async (id) => {
if (!user) return;
await removeFromWishlist(user.uid, id);
toast.success("Removed from wishlist");
};


return (
<div className="max-w-6xl mx-auto p-6">
<h1 className="text-2xl font-bold mb-4">My Wishlist</h1>
{items.length === 0 ? (
<p>No items yet.</p>
) : (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
{items.map((p) => (
<div key={p.id} className="bg-white p-4 rounded-2xl border">
<img src={p.image} alt={p.name} className="h-44 w-full object-cover rounded-xl" />
<h3 className="font-semibold mt-2">{p.name}</h3>
<p>₹{p.price}</p>
<button onClick={() => handleRemove(p.id)} className="mt-3 px-3 py-1 rounded bg-red-500 text-white">Remove</button>
</div>
))}
</div>
)}
</div>
);
}