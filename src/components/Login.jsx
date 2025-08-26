import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Get stored user
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      alert("Login successful!");
      navigate("/"); // ✅ Redirect to Market Cards page
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#10141c] text-white">
      <form
        onSubmit={handleLogin}
        className="bg-[#181c24] p-8 rounded-2xl w-96 shadow-[0_0_25px_#03DAC5]"
      >
        <h2 className="text-2xl font-bold mb-6">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 rounded bg-[#10141c] outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 rounded bg-[#10141c] outline-none"
        />

        <button
          type="submit"
          className="w-full bg-teal-500 py-2 rounded hover:bg-teal-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}



