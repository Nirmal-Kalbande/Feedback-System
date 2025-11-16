import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "#111",
        color: "white",
        padding: "15px 0",
        display: "flex",
        justifyContent: "center",
        gap: "60px",
        position: "sticky",
        top: 0,
        zIndex: 10,
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "17px" }}>
        Submit Feedback
      </Link>
      <Link to="/admin" style={{ color: "white", textDecoration: "none", fontSize: "17px" }}>
        Admin Dashboard
      </Link>
    </nav>
  );
};

export default Navbar;
