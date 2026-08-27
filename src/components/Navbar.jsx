import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        💧 Water Tracker
      </Link>

      <div className="nav-links">

        {user?.role === "admin" ? (
          <Link to="/admin">
            Admin Dashboard
          </Link>
        ) : (
          <>
            <Link to="/dashboard">
              Dashboard
            </Link>

            <Link to="/history">
              History
            </Link>
          </>
        )}

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;