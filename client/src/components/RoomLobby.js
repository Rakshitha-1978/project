import React, { useState } from "react";
import { db, auth } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import BattleRoom from "./BattleRoom";

const RoomLobby = () => {
  const [roomCode, setRoomCode] = useState("");
  const [activeRoom, setActiveRoom] = useState(null);

  // Create room
  const createRoom = async () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    await setDoc(doc(db, "rooms", code), {
      createdBy: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });

    setActiveRoom(code);
    alert("Room Code: " + code);
  };

  // Join room
  const joinRoom = async () => {
    if (!roomCode) return alert("Enter room code");

    const roomRef = doc(db, "rooms", roomCode);
    const roomSnap = await getDoc(roomRef);

    if (!roomSnap.exists()) {
      alert("Room not found");
      return;
    }

    setActiveRoom(roomCode);
  };

  if (activeRoom) {
    return <BattleRoom roomId={activeRoom} />;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>FocusRoom Lobby</h2>

      <button onClick={createRoom}>Create Room</button>

      <div style={{ marginTop: "20px" }}>
        <input
          placeholder="Enter Room Code"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
        />
        <br />
        <button onClick={joinRoom} style={{ marginTop: "10px" }}>
          Join Room
        </button>
      </div>
    </div>
  );
};

export default RoomLobby;

