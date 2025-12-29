import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">
          <div className="logo">MU</div>
          <div>
            <h1>MU Ride</h1>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Student Carpool</div>
          </div>
        </Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/rides">Rides</Link>

        {user?.role === "student" && <Link to="/profile">Profile</Link>}
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}

        {!user && <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>}

        {user && (
          <button onClick={logout} className="btn btn-primary">Logout</button>
        )}
      </nav>
    </header>
  );
}
