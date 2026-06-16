import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <div className="w-100 d-flex align-items-center">
        <Link className="navbar-brand fw-bold" to="/weddings">
          Wedding Planner
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3 flex-wrap">
          {token ? (
            <>
              <span className="text-white">Bonjour, {user?.name}</span>
              <Link className="btn btn-outline-light btn-sm" to="/weddings">
                Mariages
              </Link>
              <Link className="btn btn-outline-light btn-sm" to="/weddings/new">
                + Mariage
              </Link>
              <Link className="btn btn-outline-light btn-sm" to="/tasks">
                Taches
              </Link>
              <button className="btn btn-light btn-sm" onClick={handleLogout}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light btn-sm" to="/login">
                Connexion
              </Link>
              <Link className="btn btn-light btn-sm" to="/register">
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
