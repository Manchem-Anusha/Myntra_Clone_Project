import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Authcontext";


export default function Navbar() {
const { user, userData, logout } = useAuth();
const wishlistCount = userData?.wishlist?.length || 0;
const cartCount = (userData?.cart || []).reduce((s, i) => s + i.qty, 0);


return (
<nav className="bg-white sticky top-0 z-20 shadow-sm border-b border-gray-200">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<Link to="/" className="text-2xl font-bold text-pink-600">MyntraClone</Link>
<div className="flex items-center gap-4">
<Link to="/wishlist" className="hover:underline">Wishlist ({wishlistCount})</Link>
<Link to="/cart" className="hover:underline">Cart ({cartCount})</Link>
{user ? (
<div className="flex items-center gap-2">
<span className="text-sm text-gray-600 hidden sm:block">{user.email}</span>
<button onClick={logout} className="px-3 py-1 rounded bg-red-500 text-white">Logout</button>
</div>
) : (
<div className="flex gap-2">
<Link to="/login" className="px-3 py-1 rounded bg-blue-600 text-white">Login</Link>
<Link to="/signup" className="px-3 py-1 rounded border border-blue-600 text-blue-600">Sign Up</Link>
</div>
)}
</div>
</div>
</nav>
);
}