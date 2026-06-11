import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Private = () => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("/api/private", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((resp) => {
        if (resp.status === 401 || resp.status === 403) {
          sessionStorage.removeItem("token");
          navigate("/login");
          return null;
        }
        return resp.json();
      })
      .then((data) => {
        if (data) setUserData(data);
      });
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  if (!userData) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow" style={{ width: "100%", maxWidth: "480px" }}>
        <div className="card-body p-4 text-center">
          <h3 className="card-title mb-3">Zona privada</h3>
          <div className="alert alert-success">{userData.msg}</div>
          <p className="mb-1">
            <strong>Email:</strong> {userData.user.email}
          </p>
          <p className="mb-3">
            <strong>ID:</strong> {userData.user.id}
          </p>
          <button className="btn btn-danger" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Private;
