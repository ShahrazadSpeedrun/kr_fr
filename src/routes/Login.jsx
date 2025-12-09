import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8999/user/signin", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Login failed");
      }

      const data = await res.json();

      if (!data.success || !data.token) {
        throw new Error(data.message || "Login failed: no token received");
      }

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50">
      <div className="bg-white border border-black p-6 w-80 rounded-md shadow-md">
        <h1 className="text-xl font-bold mb-4 text-black text-center">Login</h1>

        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-black font-medium text-sm">
              Email
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="anon@gmail.com"
              required
              className="w-full p-2 border border-black rounded-md text-black focus:outline-none focus:border-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1 text-black font-medium text-sm">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
              className="w-full p-2 border border-black rounded-md text-black focus:outline-none focus:border-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 mt-2 bg-white border border-black rounded-md text-black font-semibold hover:bg-gray-100 active:bg-gray-200 transition"
          >
            Enter
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-700 text-center">
          No account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
