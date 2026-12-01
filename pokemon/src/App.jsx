import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Detailspage from "./pages/Detailspage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:name" element={<Detailspage />} />
      </Routes>
    </BrowserRouter>
  );
}