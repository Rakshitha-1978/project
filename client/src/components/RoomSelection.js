// src/components/RoomSelection.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

const generateRoomCode = () => Math.random().toString(36).substring(2, 8);

const RoomSelection = () => {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState("");

  const createRoom = async () => {
    const code = generateRoomCode();
    await setDoc(doc(db, "rooms", code), { createdAt: new Date() });
    navigate("/battle-room", { state: { roomId: code } });
  };

  const joinRoom = async () => {
    if (!roomCode.trim()) {
      alert("Enter room code");
      return;
    }
    const roomRef = doc(db, "rooms", roomCode);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) {
      alert("Room does not exist!");
      return;
    }
    navigate("/battle-room", { state: { roomId: roomCode.trim() } });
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
        width: "400px"
      }}>
        <h1 style={{ color: "#008080", fontSize: "2.5rem", marginBottom: "25px" }}>🎯 Join or Create Room</h1>

        <button
          onClick={createRoom}
          style={{
            padding: "12px 30px",
            borderRadius: "12px",
            border: "none",
            background: "#008080",
            color: "#fff",
            fontSize: "1rem",
            marginBottom: "20px",
            cursor: "pointer",
            boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
        >
          Create Room
        </button>

        <div style={{ marginTop: "20px" }}>
          <input
            placeholder="Enter Room Code"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            style={{
              padding: "12px 15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              width: "60%",
              marginRight: "10px",
              textAlign: "center",
              fontSize: "1rem",
              outline: "none",
              boxShadow: "inset 0 2px 5px rgba(0,0,0,0.1)"
            }}
          />
          <button
            onClick={joinRoom}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "none",
              background: "#008080",
              color: "#fff",
              fontSize: "1rem",
              cursor: "pointer",
              boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-3px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            Join Room
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomSelection;
