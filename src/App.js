import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import Pages
import Home from "./pages/home";
import AboutUs from "./pages/aboutus";
import Academics from "./pages/academics";
import Admission from "./pages/admission";
import Events from "./pages/events";
import Contact from "./pages/contactus";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Header / Navigation */}
        <header className="navbar">
          {/* Unique inner box for logo */}
          <div className="logo-box">
            <h1 className="logo">
              <img
                src="/images/cap4.png"
                alt="Graduation Cap"
                className="logo-icon"
              />
              HOLLYGHOST PROGRESSIVE SCHOOL
            </h1>
          </div>

          {/* Navigation links */}
          <nav className="nav-links">
            <Link to="/" className="nav-btn">Home</Link>
            <Link to="/aboutus" className="nav-btn">About Us</Link>
            <Link to="/academics" className="nav-btn">Academics</Link>
            <Link to="/admission" className="nav-btn">Admission</Link>
            <Link to="/events" className="nav-btn">Events</Link>
            <Link to="/contact" className="nav-btn">Contact Us</Link>
          </nav>
        </header>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-column">
            <h4>About Us</h4>
            <p>
              HollyGhost Progressive School is committed to excellence in
              education and holistic student development.
            </p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admission">Admission</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact Info</h4>
            <p> Location: Nairobi, Kenya</p>
            <p> Phone: +254 745546762</p>
            <p> Email: info@hollyghostschool.ac.ke</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
<marque>Developed by Frank </marque>

export default App;
