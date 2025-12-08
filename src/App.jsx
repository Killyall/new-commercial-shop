import { BrowserRouter, Routes, Route } from "react-router-dom";
import Faq from "./pages/Faq";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/faq" element={<Faq />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
