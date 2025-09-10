import { useEffect, useState } from "react";
import { getCart, updateCartItem, removeCartItem } from "../api";

export default function Cart({ token }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (token) getCart(token).then(setCart);
  }, [token]);

  const handleUpdate = async (id, qty) => {
    const newCart = await updateCartItem(token, id, qty);
    setCart(newCart);
  };

  const handleRemove = async (id) => {
    const newCart = await removeCartItem(token, id);
    setCart(newCart);
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item.id}>
          Product: {item.productId}, Qty: {item.quantity}
          <button onClick={() => handleUpdate(item.id, item.quantity + 1)}>+</button>
          <button onClick={() => handleUpdate(item.id, item.quantity - 1)}>-</button>
          <button onClick={() => handleRemove(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
