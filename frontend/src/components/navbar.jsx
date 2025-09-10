import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ccc", display: "flex", justifyContent: "space-between" }}>
      <div>
        <Link to="/">Products</Link> | <Link to="/cart">Cart</Link>
      </div>
      <div>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
