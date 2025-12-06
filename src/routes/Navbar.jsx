import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/login");
  };

  const goToCreate = () => {
    navigate("/create");
  };

  const goToPosts = () => {
    navigate("/");
  };

  return (
    <>
      <div className="navbar">
        <h2 className="nav-title" onClick={goToPosts}>2chan</h2>
        <div>
          <button className="nav-button" onClick={goToCreate}>New post</button>
          <button className="logout" onClick={logout}>Logout</button>
        </div>
      </div>

      <style>{`
        .navbar {
          width: 100%;
          padding: 10px 20px;
          border-bottom: 1px solid #000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-sizing: border-box;
        }

        .nav-title {
          margin: 0;
          font-size: 20px;
        }

        .logout, .nav-button {
          padding: 5px 10px;
          font-size: 14px;
          border: 1px solid #000;
          background: white;
          cursor: pointer;
          margin-left: 5px;
        }
      `}</style>
    </>
  );
}
