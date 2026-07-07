import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/ui/home";
import Register from "@/pages/auth/register/ui/register";

import "./index.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
