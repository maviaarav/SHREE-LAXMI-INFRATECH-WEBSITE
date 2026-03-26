import { NavLink } from "react-router-dom";
import './navbar.css';

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <div className="logoImage"></div>
        <div className="logoText">
          Shree Lakshmi Infratech
        </div>
      </div>

      <div className="navLinks">
        <NavLink to="/" end >
          Home
        </NavLink>

        <NavLink to="/about" >
          About Us
        </NavLink>

        <NavLink to="/projects" >
          Projects
        </NavLink>

        <NavLink to="/contact" >
          Contact Us
        </NavLink>
      </div>
      <div className="connect">
        <NavLink to="/connect"  className="connectButton">
          Connect Now
        </NavLink>
        <NavLink to='/quote' className="quoteButton">
          Get Quote
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;