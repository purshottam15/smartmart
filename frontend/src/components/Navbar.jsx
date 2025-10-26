import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import shopping from "../shopping.png";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [login, setLogin] = useState(true);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleProfile = () => setProfileOpen(!profileOpen);
  const logout = () => {
    setLogin(false);
    localStorage.clear("token");
    navigate("/login");
  };

  return (
    <header className="bg-gradient-to-r from-indigo-800 via-blue-600 to-cyan-500 text-white shadow-2xl backdrop-blur-md sticky top-0 z-50">
      <div className="px-6 py-3 max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={shopping} alt="SmartMart Logo" className="w-10 sm:w-14 drop-shadow-lg" />
          <span className="font-bold text-2xl tracking-wide hover:scale-105 transition-all">
            SmartMart
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-x-8 items-center font-semibold">
          <Link
            to="/"
            className="relative hover:text-yellow-200 transition-all duration-200 group"
          >
            Home
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            to="/products/all"
            className="relative hover:text-yellow-200 transition-all duration-200 group"
          >
            Products
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            to="/cart"
            className="relative hover:text-yellow-200 transition-all duration-200 group"
          >
            Cart
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            to="/myorder"
            className="relative hover:text-yellow-200 transition-all duration-200 group"
          >
            Orders
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* Profile Dropdown */}
          <div className="relative cursor-pointer">
            <button
              onClick={toggleProfile}
              className="ml-4 w-10 h-10 rounded-full overflow-hidden border-2 border-white hover:scale-110 transition-transform shadow-md"
            >
              <img
                src="https://cdn.pixabay.com/photo/2020/06/30/10/23/icon-5355896_1280.png"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-44 bg-white text-gray-700 rounded-lg shadow-lg ring-1 ring-gray-200 overflow-hidden animate-fadeIn z-50">
                <Link
                  to="/profile"
                  className="block px-4 py-2 hover:bg-gray-100 transition"
                >
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-white focus:outline-none" onClick={toggleMenu}>
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M3 5h14M3 10h14M3 15h14"
              clipRule="evenodd"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-white text-gray-800 w-full p-4 space-y-3 border-t border-gray-300 animate-slideDown">
          <Link
            to="/"
            className="block font-semibold hover:text-blue-600 transition"
          >
            Home
          </Link>
          <Link
            to="/products/all"
            className="block font-semibold hover:text-blue-600 transition"
          >
            Products
          </Link>
          <Link
            to="/cart"
            className="block font-semibold hover:text-blue-600 transition"
          >
            Cart
          </Link>
          <Link
            to="/myorder"
            className="block font-semibold hover:text-blue-600 transition"
          >
            Orders
          </Link>
          <Link
            to="/profile"
            className="block font-semibold hover:text-blue-600 transition"
          >
            Profile
          </Link>
          <button
            onClick={logout}
            className="block font-semibold text-red-600 hover:text-red-700"
          >
            Logout
          </button>
        </nav>
      )}
    </header>
  );
}
