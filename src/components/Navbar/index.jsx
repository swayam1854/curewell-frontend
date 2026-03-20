import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">CureWell</h2>

      <div className="nav-links">
        <Link to="/">View Doctors</Link>
        <Link to="/add-doctor">Add Doctor</Link>
        <Link to="/specializations">View Specializations</Link>
        <Link to="/today-surgeries">View Today's Surgeries</Link>
      </div>
    </div>
  );
};

export default Navbar;