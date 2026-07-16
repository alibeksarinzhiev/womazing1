import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/ui/home";
import Catalog from "../pages/catalog/ui/catalog";
import Register from "@/pages/auth/register/ui/register";
import One from '../pages/one-product/ui/one-product' 
import "./index.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalog" element={<Catalog />} />
      <Route path="/register" element={<Register />} />
      <Route path="/one" element={<One />}/>
    </Routes>
  );
}

export default App;
