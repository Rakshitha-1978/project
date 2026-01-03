// src/components/TaskPage.js
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const TaskPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const roomId = location.state?.roomId;
  const displayName = localStorage.getItem("displayName") || "Guest";
  const totalQuestions = location.state?.numQuestions || 5;
  const timerMinutes = location.state?.timerMinutes || 10;

  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState("");
  const [correct, setCorrect] = useState(0);
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timerMinutes * 60);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          endTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Generate new addition question
  const generateQuestion = () => {
    setA(Math.floor(Math.random() * 10));
    setB(Math.floor(Math.random() * 10));
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const submitAnswer = () => {
    if (parseInt(answer) === a + b) setCorrect(correct + 1);
    setAnswer("");
    if (currentQ + 1 >= totalQuestions) {
      endTest();
    } else {
      setCurrentQ(currentQ + 1);
      generateQuestion();
    }
  };

  const endTest = async () => {
    try {
      await addDoc(collection(db, "results"), {
        user: displayName,
        roomId,
        correct,
        totalQuestions,
        timeTaken: timerMinutes * 60 - timeLeft,
        createdAt: serverTimestamp()
      });
      navigate("/results", { state: { roomId } });
    } catch (error) {
      console.error("Error saving results:", error);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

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
        padding: "50px",
        borderRadius: "25px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "450px"
      }}>
        <h2 style={{ color: "#008080", marginBottom: "15px", fontSize: "2rem" }}>🧠 Solve Problems</h2>
        <h3 style={{ marginBottom: "20px", fontSize: "1.2rem" }}>
          Timer: {minutes}:{seconds < 10 ? "0" : ""}{seconds}
        </h3>
        <h3 style={{ marginBottom: "25px", fontSize: "1.2rem" }}>Question {currentQ + 1} / {totalQuestions}</h3>

        <div style={{
          background: "#E0F2F1",
          padding: "30px",
          borderRadius: "15px",
          margin: "25px 0",
          fontSize: "2rem",
          boxShadow: "inset 0 4px 10px rgba(0,0,0,0.15)"
        }}>
          {a} + {b} = ?
        </div>

        <input
          type="number"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "15px",
            border: "1px solid #ccc",
            width: "150px",
            marginBottom: "20px",
            textAlign: "center",
            fontSize: "1.2rem",
            boxShadow: "inset 0 3px 6px rgba(0,0,0,0.1)"
          }}
        />
        <br />

        <button
          onClick={submitAnswer}
          style={{
            padding: "14px 28px",
            borderRadius: "15px",
            border: "none",
            background: "#008080",
            color: "#fff",
            cursor: "pointer",
            marginRight: "12px",
            fontSize: "1rem",
            fontWeight: "bold",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
        >
          Submit
        </button>

        <button
          onClick={endTest}
          style={{
            padding: "14px 28px",
            borderRadius: "15px",
            border: "none",
            background: "#00BFA5",
            color: "#fff",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
        >
          End Test
        </button>
      </div>
    </div>
  );
};

export default TaskPage;
