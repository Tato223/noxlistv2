import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/home.tsx";
import LevelInfo from "./pages/levelInfo.tsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/level/:id" element={<LevelInfo />} />
      </Routes>
    </>
  );
}

export default App;
