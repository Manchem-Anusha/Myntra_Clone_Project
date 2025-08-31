import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Authcontext";
import { addToCart, addToWishlist } from "../utils/firestoreHelpers";
import toast from "react-hot-toast";


export default function ProductCard({ product }) {
const { user } = useAuth();


const handleWishlist = async () => {
if (!user) return toast.error("Please login first");
await addToWishlist(user.uid, product.id);
toast.success("Added to wishlist");
};


const handleCart = async () => {
if (!user) return toast.error("Please login first");
await addToCart(user.uid, product.id, 1);
toast.success("Added to cart");
};


return (
<div className="bg-white border rounded-2xl p-3 shadow-sm hover:shadow-md transition">
<Link to={`/product/${product.id}`}>
<img src={product.image} alt={product.name} className="h-48 w-full object-cover rounded-xl" />
<h3 className="font-semibold mt-3 line-clamp-1">{product.name}</h3>
</Link>
<p className="text-gray-700">₹{product.price}</p>
<div className="flex gap-2 mt-3">
<button onClick={handleCart} className="flex-1 bg-pink-600 text-white py-2 rounded-xl">Add to Cart</button>
<button onClick={handleWishlist} className="flex-1 border border-pink-600 text-pink-600 py-2 rounded-xl">Wishlist</button>
</div>
</div>
);
}