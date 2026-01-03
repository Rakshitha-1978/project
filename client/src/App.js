import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import RoomSelection from "./components/RoomSelection";
import BattleRoom from "./components/BattleRoom";
import TaskPage from "./components/TaskPage";
import ResultPage from "./components/ResultPage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/room-selection" element={<RoomSelection />} />
        <Route path="/battle-room" element={<BattleRoom />} />
        <Route path="/task" element={<TaskPage />} />
        <Route path="/results" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
