import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="w-full px-6 py-3 bg-white border-b border-gray-300 flex justify-between items-center">
      
      {/* Лого */}
      <h2 
        className="text-xl font-bold tracking-wide cursor-pointer text-black"
        onClick={() => navigate("/")}
      >
        2chan
      </h2>

      {/* Правые кнопки */}
      <div className="flex gap-3">
        <button
          onClick={() => navigate("/create")}
          className="px-4 py-1.5 text-sm border border-black rounded-md bg-white text-black 
                     hover:bg-gray-100 active:bg-gray-200 transition"
        >
          Admin
        </button>

        <button
          onClick={() => navigate("/login")}
          className="px-4 py-1.5 text-sm border border-black rounded-md bg-white text-black 
                     hover:bg-gray-100 active:bg-gray-200 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
