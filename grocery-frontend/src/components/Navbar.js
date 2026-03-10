import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../authSlice"; // your auth slice
import "./Navbar.css";

export default function Navbar({ openCart }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      dispatch(logout());
    }
  };

  return (
    <div className="navbar">
      <h2>Grocery Hut</h2>

      {user ? (
        <div>
          {/* ✅ Display username correctly */}
          <span style={{ marginRight: "10px" }}>
            Hi, {user.username || user.name || "User"}
          </span>
          <button onClick={handleLogout}>Logout</button>
          <button onClick={openCart} style={{ marginLeft: "10px" }}>
            View Cart
          </button>
        </div>
      ) : (
        <div>
          <button>Login</button>
          <button>Signup</button>
        </div>
      )}
    </div>
  );
}
