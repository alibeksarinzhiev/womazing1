import { Routes, Route } from "react-router-dom";
import Home from "@/pages/home/ui/home";
import Register from "@/pages/auth/register/ui/register";
import Catalog from "@/pages/catalog/ui/catalog";
import "./index.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/catalog" element={<Catalog />}/>
    </Routes>
  );
}

export default App;
