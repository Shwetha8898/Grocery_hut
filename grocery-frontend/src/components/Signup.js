import React, { useState } from "react";
import axios from "axios";

export default function Signup({ switchToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(null);

    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      // Call Django signup API
      const res = await axios.post(
        "/api/signup/",
        { username, password },
        { withCredentials: true }
      );

      if (res.data.status === "ok") {
        alert("Signup successful! Please log in.");
        if (typeof switchToLogin === "function") {
          switchToLogin(); // safely switch to login page
        }
        setUsername("");
        setPassword("");
      } else {
        setError(res.data.error || "Signup failed");
      }
    } catch (err) {
      console.error("Signup failed:", err);
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Signup</h2>
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#27ae60",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Signup
        </button>
      </form>

      <p style={{ marginTop: "15px", fontSize: "14px" }}>
        Already have an account?{" "}
        <span
          onClick={switchToLogin}
          style={{ color: "#007bff", cursor: "pointer", textDecoration: "underline" }}
        >
          Login
        </span>
      </p>
    </div>
  );
}
