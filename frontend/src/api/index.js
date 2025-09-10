const API_URL = "http://localhost:4000/api";

export async function signup(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function fetchProducts(filters = {}) {
  const query = new URLSearchParams(filters).toString();
  const res = await fetch(`${API_URL}/products?${query}`);
  return res.json();
}

export async function getCart(token) {
  const res = await fetch(`${API_URL}/cart`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}

export async function addToCart(token, productId, quantity) {
  const res = await fetch(`${API_URL}/cart`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}` 
    },
    body: JSON.stringify({ productId, quantity })
  });
  return res.json();
}

export async function updateCartItem(token, itemId, quantity) {
  const res = await fetch(`${API_URL}/cart/${itemId}`, {
    method: "PUT",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}` 
    },
    body: JSON.stringify({ quantity })
  });
  return res.json();
}

export async function removeCartItem(token, itemId) {
  const res = await fetch(`${API_URL}/cart/${itemId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}

// Optional: merge guest cart into server cart
export async function mergeCart(token, guestCart) {
  for (let item of guestCart) {
    await addToCart(token, item.productId, item.quantity);
  }
}
