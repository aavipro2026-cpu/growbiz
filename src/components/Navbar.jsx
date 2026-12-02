
import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">

        <a href="#home" className="logo">
          Grow<span>Biz.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-button">
            Contact Us
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
