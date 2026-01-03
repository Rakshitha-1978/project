// src/components/Login.js
import React, { useEffect, useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check if user info is already in localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      navigate("/room-selection");
    }
  }, [navigate]);

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const userData = {
        name: result.user.displayName,
        email: result.user.email,
      };
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("displayName", userData.name);
      setUser(userData);
      navigate("/room-selection");
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed! Try again.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#E0F7FA",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        background: "#ffffff",
        padding: "40px",
        borderRadius: "20px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.2), 0 5px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "350px"
      }}>
        <h1 style={{ color: "#008080", fontSize: "2.5rem", marginBottom: "20px" }}>🔥 FocusRoom</h1>
        <p style={{ marginBottom: "25px", fontSize: "1.1rem", color: "#333" }}>Sign in to start</p>

        <button
          onClick={handleGoogleLogin}
          style={{
            padding: "12px 25px",
            borderRadius: "12px",
            border: "none",
            background: "#008080",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
