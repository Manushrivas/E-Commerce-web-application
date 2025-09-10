import { useEffect, useState } from "react";
import { fetchProducts, addToCart } from "../api";

export default function Products({ token }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const handleAdd = async (id) => {
    if (!token) return alert("Login first");
    await addToCart(token, id, 1);
    alert("Added to cart!");
  };

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.title} - ${p.price}
            <button onClick={() => handleAdd(p.id)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
