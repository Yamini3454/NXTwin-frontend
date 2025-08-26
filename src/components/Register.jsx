import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");   // ✅ Added Email
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy save (later connect to AuthContext / backend)
    if (name && email && password) {
      localStorage.setItem("user", JSON.stringify({ name, email, password }));
      alert("Registration successful! Please login.");
      navigate("/login"); // ✅ After register, go to Login page
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#10141c] text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-[#181c24] p-8 rounded-2xl w-96 shadow-[0_0_25px_#03DAC5]"
      >
        <h2 className="text-2xl font-bold mb-6">Register</h2>

        {/* Name Field */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 p-2 rounded bg-[#10141c] outline-none"
        />

        {/* Email Field */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 rounded bg-[#10141c] outline-none"
        />

        {/* Password Field */}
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
          Register
        </button>

        <p className="mt-4 text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-400 hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

