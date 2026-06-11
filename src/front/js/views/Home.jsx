import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="container text-center mt-5">
    <h1 className="display-4">JWT Auth Demo</h1>
    <p className="lead">Proyecto de autenticación con Flask + React + JWT</p>
    <div className="mt-4">
      <Link to="/signup" className="btn btn-primary me-3">Registrarse</Link>
      <Link to="/login" className="btn btn-outline-primary">Iniciar sesión</Link>
    </div>
  </div>
);

export default Home;
