import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById, addToCart, addToWishlist } from "../utils/firestoreHelpers";
import { useAuth } from "../contexts/Authcontext";
import toast from "react-hot-toast";


export default function ProductDetails() {
const { id } = useParams();
const [product, setProduct] = useState(null);
const { user } = useAuth();


useEffect(() => {
(async () => {
const p = await getProductById(id);
setProduct(p);
})();
}, [id]);


if (!product) return <div className="max-w-6xl mx-auto p-6">Loading...</div>;


const handleCart = async () => {
if (!user) return toast.error("Please login first");
await addToCart(user.uid, product.id, 1);
toast.success("Added to cart");
};


const handleWishlist = async () => {
if (!user) return toast.error("Please login first");
await addToWishlist(user.uid, product.id);
toast.success("Added to wishlist");
};


return (
<div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
<img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded-2xl bg-white" />
<div>
<h1 className="text-3xl font-bold">{product.name}</h1>
<p className="text-xl mt-2">₹{product.price}</p>
<p className="text-gray-700 mt-4">{product.description}</p>
<div className="flex gap-3 mt-6">
<button onClick={handleCart} className="bg-pink-600 text-white px-5 py-2 rounded-xl">Add to Cart</button>
<button onClick={handleWishlist} className="border border-pink-600 text-pink-600 px-5 py-2 rounded-xl">Wishlist</button>
</div>
</div>
</div>
);
}