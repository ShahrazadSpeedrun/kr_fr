import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8999/user/signup", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Signup failed");
      }


      navigate("/login");
      
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div id="signup" className="login-wrapper">
        <div className="login-box">
          <h1>Sign Up</h1>

          {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="anon"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="anon@mail.com"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
            </label>

            <button type="submit">Register</button>
          </form>

          <p className="notice">
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </div>

      <style>{`
        body, html {
          height: 100%;
          margin: 0;
          font-family: sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-wrapper {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-box {
          padding: 20px;
          border: 1px solid #000;
          width: 250px;
        }

        .login-box h1 {
          font-size: 18px;
          margin-bottom: 10px;
        }

        .login-box label {
          display: block;
          margin-bottom: 10px;
          font-size: 14px;
        }

        .login-box input {
          width: 100%;
          padding: 5px;
          font-size: 14px;
          border: 1px solid #000;
          box-sizing: border-box;
        }

        .login-box button {
          width: 100%;
          padding: 7px;
          font-size: 14px;
          border: 1px solid #000;
          cursor: pointer;
        }

        .notice {
          margin-top: 10px;
          font-size: 12px;
        }

        .notice a {
          text-decoration: none;
          color: blue;
        }
      `}</style>
    </>
  );
}
