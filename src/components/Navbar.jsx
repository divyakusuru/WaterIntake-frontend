import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>
        Water Tracker
      </h2>

      <div className="navbar-links">

        {user?.role === "admin" ? (

          <Link to="/admin">
            Admin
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
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;