import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;