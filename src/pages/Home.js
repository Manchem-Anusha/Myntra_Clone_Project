import { useEffect, useState } from "react";
import { getAllProducts } from "../utils/firestoreHelpers";


export default function Home() {
const [products, setProducts] = useState([]);


useEffect(() => {
(async () => {
setProducts(await getAllProducts());
})();
}, []);


return (
<div className="max-w-6xl mx-auto p-6">
<h1 className="text-2xl font-bold mb-4">Trending Products</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
{products.map((p) => (
<Product key={p.id} product={p} />
))}
</div>
</div>
);
}


function Product({ product }) {
const ProductCard = require("../components/Productcard").default;
return <ProductCard product={product} />;
}