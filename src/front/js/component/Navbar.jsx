import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">JWT Auth</Link>
      <div className="ms-auto d-flex gap-2">
        {!token && (
          <>
            <Link to="/signup" className="btn btn-outline-light btn-sm">Registrarse</Link>
            <Link to="/login" className="btn btn-light btn-sm">Iniciar sesión</Link>
          </>
        )}
        {token && (
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
