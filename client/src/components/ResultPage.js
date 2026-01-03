// src/components/ResultPage.js
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const roomId = location.state?.roomId;

  const [results, setResults] = useState([]);
  const displayName = localStorage.getItem("displayName") || "Guest";

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const q = query(
          collection(db, "results"),
          where("roomId", "==", roomId)
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => doc.data());

        // Sort manually by correct desc, then timeTaken asc
        data.sort((a, b) => {
          if (b.correct !== a.correct) return b.correct - a.correct;
          return a.timeTaken - b.timeTaken;
        });

        setResults(data);
      } catch (err) {
        console.error("Error fetching results:", err);
      }
    };
    fetchResults();
  }, [roomId]);

  const goHome = () => {
    navigate("/"); // Go back to login/home
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#E0F7FA",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px"
    }}>
      <div style={{
        background: "#ffffff",
        padding: "40px",
        borderRadius: "25px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.1)",
        width: "500px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#008080", marginBottom: "25px" }}>🏆 Session Results</h2>

        {results.length === 0 ? (
          <p>Loading results...</p>
        ) : (
          <div>
            {results.map((r, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: r.user === displayName ? "#B2DFDB" : "#E0F2F1",
                marginBottom: "10px",
                padding: "12px 20px",
                borderRadius: "12px",
                boxShadow: "inset 0 2px 5px rgba(0,0,0,0.1)",
                fontWeight: r.user === displayName ? "bold" : "normal"
              }}>
                <span>{index + 1}. {r.user}</span>
                <span>{r.correct} / {r.totalQuestions} ✅</span>
              </div>
            ))}
          </div>
        )}

        {/* Home button */}
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={goHome}
            style={{
              padding: "12px 25px",
              borderRadius: "12px",
              border: "none",
              background: "#008080",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={e => e.target.style.transform = "translateY(-3px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
