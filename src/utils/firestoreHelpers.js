import { db } from "../firebase";
import {
collection,
doc,
getDoc,
getDocs,
setDoc,
updateDoc,
} from "firebase/firestore";


export async function ensureUserDoc(uid) {
const ref = doc(db, "users", uid);
const snap = await getDoc(ref);
if (!snap.exists()) await setDoc(ref, { cart: [], wishlist: [] });
return ref;
}


export async function getAllProducts() {
const snap = await getDocs(collection(db, "products"));
return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}


export async function getProductById(id) {
const ref = doc(db, "products", id);
const s = await getDoc(ref);
return s.exists() ? { id: s.id, ...s.data() } : null;
}


export async function addToWishlist(uid, productId) {
const userRef = await ensureUserDoc(uid);
const s = await getDoc(userRef);
const wishlist = s.data().wishlist || [];
if (!wishlist.find((i) => i.productId === productId)) {
const updated = [...wishlist, { productId }];
await updateDoc(userRef, { wishlist: updated });
}
}


export async function removeFromWishlist(uid, productId) {
const userRef = await ensureUserDoc(uid);
const s = await getDoc(userRef);
const wishlist = s.data().wishlist || [];
const updated = wishlist.filter((i) => i.productId !== productId);
await updateDoc(userRef, { wishlist: updated });
}


export async function addToCart(uid, productId, qty = 1) {
const userRef = await ensureUserDoc(uid);
const s = await getDoc(userRef);
const cart = s.data().cart || [];
const idx = cart.findIndex((i) => i.productId === productId);
if (idx >= 0) {
cart[idx] = { ...cart[idx], qty: cart[idx].qty + qty };
} else {
cart.push({ productId, qty });
}
await updateDoc(userRef, { cart });
}


export async function setCartQty(uid, productId, qty) {
const userRef = await ensureUserDoc(uid);
const s = await getDoc(userRef);
let cart = s.data().cart || [];
const idx = cart.findIndex((i) => i.productId === productId);
if (idx >= 0) {
if (qty <= 0) {
cart = cart.filter((i) => i.productId !== productId);
} else {
cart[idx] = { ...cart[idx], qty };
}
}
}