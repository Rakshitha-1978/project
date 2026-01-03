// src/components/BattleRoom.js
import React, { useState, useEffect } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";
import { db } from "../firebase";

const BattleRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const roomId = location.state?.roomId;
  const displayName = localStorage.getItem("displayName") || "Guest";

  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [numQuestions, setNumQuestions] = useState(5);
  const [timerMinutes, setTimerMinutes] = useState(10);

  // Listen for goals in this room
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "goals"), (snap) => {
      const data = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(g => g.roomId === roomId);
      setGoals(data);
    });
    return unsub;
  }, [roomId]);

  const addGoal = async () => {
    if (!goal) return;
    await addDoc(collection(db, "goals"), {
      text: goal,
      user: displayName,
      roomId,
      status: "Pending",
      createdAt: new Date()
    });
    setGoal("");
  };

  const startSession = () => {
    if (goals.length === 0) {
      alert("Please add at least one goal to start!");
      return;
    }
    navigate("/task", { state: { roomId, numQuestions, timerMinutes } });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#E0F7FA",
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: "40px"
    }}>
      <div style={{
        background: "#ffffff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.2), 0 5px 10px rgba(0,0,0,0.1)",
        width: "450px"
      }}>
        {/* Header */}
        <h2 style={{ textAlign: "center", color: "#008080", marginBottom: "10px" }}>
          Room: {roomId}
        </h2>
        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Hello, {displayName} 👋
        </h3>

        {/* Goal input */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Enter your micro-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #ccc",
              marginRight: "10px",
              boxShadow: "inset 0 2px 5px rgba(0,0,0,0.1)",
              fontSize: "1rem"
            }}
          />
          <button
            onClick={addGoal}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "none",
              background: "#008080",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            Add Goal
          </button>
        </div>

        {/* Question & Timer selection */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "25px" }}>
          <div>
            <label style={{ fontWeight: "bold" }}>Questions:</label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              style={{ marginLeft: "10px", padding: "6px", borderRadius: "8px" }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div>
            <label style={{ fontWeight: "bold" }}>Timer:</label>
            <select
              value={timerMinutes}
              onChange={(e) => setTimerMinutes(Number(e.target.value))}
              style={{ marginLeft: "10px", padding: "6px", borderRadius: "8px" }}
            >
              <option value={10}>10 min</option>
              <option value={20}>20 min</option>
              <option value={30}>30 min</option>
              <option value={60}>1 hour</option>
            </select>
          </div>
        </div>

        {/* Start session button */}
        <button
          onClick={startSession}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "#00BFA5",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
            marginBottom: "25px"
          }}
          onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
        >
          Start Session
        </button>

        {/* List of goals in room */}
        <h3 style={{ marginBottom: "15px", textAlign: "center" }}>Goals in Room</h3>
        <div>
          {goals.map((g, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              borderRadius: "10px",
              background: "#E0F2F1",
              marginBottom: "8px",
              boxShadow: "inset 0 2px 5px rgba(0,0,0,0.1)",
              fontSize: "0.95rem"
            }}>
              <span><b>{g.user}</b> — {g.text}</span>
              <span style={{ color: "#555" }}>{g.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BattleRoom;
