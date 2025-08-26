import React, { useState } from "react";
import { Link } from "react-router-dom";
import Profile from "../assets/profile.svg";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-[#10141c] relative shadow-[0_0_25px_#03DAC5]">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <span className="text-2xl font-bold text-white">NxtWin</span>
        <ul className="flex gap-6 ml-8">
          <li>
            <Link to="/" className="text-white hover:text-teal-400 cursor-pointer">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/bids"
              className="text-white hover:text-teal-400 cursor-pointer flex items-center gap-1"
            >
              Bids{" "}
              <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span>
            </Link>
          </li>
          <li>
            <Link to="/simulator" className="text-white hover:text-teal-400 cursor-pointer">
              Simulator
            </Link>
          </li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search Box */}
        <input
          type="text"
          placeholder="Search markets, assets, pairs..."
          className="px-4 py-2 rounded bg-[#181c24] text-white outline-none w-72"
        />

        {/* Notifications */}
        <button className="relative">
          <span className="material-icons text-white">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#03DAC5] rounded-full"></span>
        </button>

        {/* Profile Image with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#03DAC5]"
          >
            <img src={Profile} alt="Profile" className="w-full h-full object-cover invert" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-[#181c24] rounded-lg shadow-lg py-2 z-50">
              <Link
                to="/login"
                className="block px-4 py-2 text-white hover:bg-teal-600 rounded"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block px-4 py-2 text-white hover:bg-teal-600 rounded"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

