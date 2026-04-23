import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>StayEase</div>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li>Mission</li>
        <li>Vision</li>
        <li>Contact</li>
      </ul>

      <button className="login-btn" onClick={() => navigate("/login")}>
        Login
      </button>
    </nav>
  );
}

export default Navbar;