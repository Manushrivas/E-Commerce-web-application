// frontend/src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Signup from "./pages/signup";
import Products from "./pages/products";
import Cart from "./pages/cart";
import Navbar from "./components/navbar";

import { mergeCart as apiMergeCart } from "./api";

export default function App() {
  // user and token persisted in localStorage
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  // guest cart: array of { productId, quantity } kept in localStorage while not logged in
  const [guestCart, setGuestCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("guestCart") || "[]"); } catch { return []; }
  });

  // persist guestCart
  useEffect(() => {
    localStorage.setItem("guestCart", JSON.stringify(guestCart || []));
  }, [guestCart]);

  // persist user + token
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  // Called by Login/Signup pages when backend returns auth result.
  // Expecting authResp to contain { token, user, ... }
  const handleAuthSuccess = async (authResp) => {
    if (!authResp) return;
    const accessToken = authResp.token || authResp.accessToken || authResp.access_token;
    const respUser = authResp.user || (authResp.user === undefined ? null : authResp);

    // set local state
    setToken(accessToken);
    setUser(respUser);

    // merge guest cart into server-side cart, if any guest items exist
    if (accessToken && Array.isArray(guestCart) && guestCart.length > 0) {
      try {
        // apiMergeCart(token, guestCart) — uses your api helper
        await apiMergeCart(accessToken, guestCart);
        setGuestCart([]); // clear after successful merge
      } catch (err) {
        // merging failure shouldn't block login — just log
        console.error("Cart merge failed:", err);
      }
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    // keep guestCart as-is (user can still see it as guest)
  };

  // Add item to guest cart (called by Products when not logged in)
  const addGuestItem = ({ productId, quantity = 1 }) => {
    setGuestCart(prev => {
      const existing = prev.find(i => i.productId === productId);
      if (existing) {
        return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { productId, quantity }];
    });
  };

  // Protected route helper
  function RequireAuth({ children }) {
    if (!token) return <Navigate to="/login" replace />;
    return children;
  }

  return (
    <BrowserRouter>
      <div style={{ maxWidth: 1100, margin: "0 auto", fontFamily: "Arial, Helvetica, sans-serif" }}>
        <Navbar user={user} onLogout={handleLogout} />

        <main style={{ padding: 16 }}>
          <Routes>
            <Route
              path="/"
              element={
                <Products
                  token={token}
                  addGuestItem={(it) => addGuestItem(it)}
                />
              }
            />

            <Route
              path="/cart"
              element={
                <Cart
                  token={token}
                  guestCart={guestCart}
                  setGuestCart={setGuestCart}
                />
              }
            />

            <Route
              path="/login"
              element={<Login onLogin={handleAuthSuccess} />}
            />

            <Route
              path="/signup"
              element={<Signup onSignup={handleAuthSuccess} />}
            />

            {/* example of protected page usage:
                <Route path="/orders" element={<RequireAuth><Orders token={token} /></RequireAuth>} />
            */}

            <Route path="*" element={<div style={{ padding: 24 }}>404 — Page not found</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
