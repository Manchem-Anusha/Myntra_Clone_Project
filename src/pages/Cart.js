// src/pages/Cart.js
import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../contexts/Authcontext";
import { getAllProducts, removeFromCart, setCartQty } from "../utils/firestoreHelpers";
import { Link } from "react-router-dom";

export default function Cart() {
  const { user, userData } = useAuth();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const all = await getAllProducts();
        setProducts(all);
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    })();
  }, []);

  const items = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return (userData?.cart || [])
      .map((c) => {
        const prod = map.get(c.productId);
        if (!prod) return null;
        return { ...prod, qty: c.qty ?? 0, productId: c.productId };
      })
      .filter(Boolean);
  }, [products, userData]);

  const total = items.reduce((sum, it) => sum + (it.price || 0) * (it.qty || 0), 0);

  const handleInc = async (pid) => {
    if (!user) return alert("Please login first");
    const current = userData?.cart?.find((i) => i.productId === pid)?.qty || 0;
    await setCartQty(user.uid, pid, current + 1);
  };

  const handleDec = async (pid) => {
    if (!user) return alert("Please login first");
    const current = userData?.cart?.find((i) => i.productId === pid)?.qty || 0;
    await setCartQty(user.uid, pid, current - 1); // helper removes item when qty <= 0
  };

  const handleRemove = async (pid) => {
    if (!user) return alert("Please login first");
    await removeFromCart(user.uid, pid);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((i) => (
              <div
                key={i.productId}
                className="bg-white p-4 rounded-2xl border flex gap-4 items-center"
              >
                <img
                  src={i.image}
                  alt={i.name}
                  className="h-24 w-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{i.name}</h3>
                  <p>₹{i.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleDec(i.productId)}
                      className="px-2 py-1 border rounded"
                      aria-label={`decrease-${i.productId}`}
                    >
                      -
                    </button>
                    <span>{i.qty}</span>
                    <button
                      onClick={() => handleInc(i.productId)}
                      className="px-2 py-1 border rounded"
                      aria-label={`increase-${i.productId}`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(i.productId)}
                  className="px-3 py-1 rounded bg-red-500 text-white"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 rounded-2xl border h-fit">
            <h2 className="font-semibold text-lg">Order Summary</h2>
            <div className="flex justify-between mt-2">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <Link
              to="/checkout"
              className="block mt-4 text-center bg-pink-600 text-white py-2 rounded-xl"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
