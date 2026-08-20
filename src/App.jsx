import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import EastIndia from "./pages/EastIndia";
import WestIndia from "./pages/WestIndia";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Experiences from "./pages/Experiences";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Journal from "./pages/Journal";
import Contact from "./pages/Contact";
import PlanTrip from "./pages/PlanTrip";
import Reviews from "./pages/Reviews";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/east-india" element={<EastIndia />} />
        <Route path="/west-india" element={<WestIndia />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/experiences" element={<Experiences />} />

        {/* Information Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/contact" element={<Contact />} />

        {/* Extra Pages */}
        <Route path="/plan-trip" element={<PlanTrip />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;