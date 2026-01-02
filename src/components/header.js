import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icons

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const goToTeacherDashboard = () => {
    navigate("/teacher-dashboard");
  };

  return (
    <header className="p-4 bg-black-100 text-white shadow-md custom-blue-color border-b border-gray-700 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-lg sm:text-xl font-bold">Event Registration</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link
            className="relative pb-1 text-white hover:text-gray-200 transition-colors duration-300 
              after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-gray-200 
              after:transition-all after:duration-300 hover:after:w-full"
            to="/"
          >
            Home
          </Link>
          <Link
            className="relative pb-1 text-white hover:text-gray-200 transition-colors duration-300 
              after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-gray-200 
              after:transition-all after:duration-300 hover:after:w-full"
            to="/about"
          >
            About
          </Link>
          <Link
            className="relative pb-1 text-white hover:text-gray-200 transition-colors duration-300 
              after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-gray-200 
              after:transition-all after:duration-300 hover:after:w-full"
            to="/services"
          >
            Services
          </Link>
          <Link
            className="relative pb-1 text-white hover:text-gray-200 transition-colors duration-300 
              after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-gray-200 
              after:transition-all after:duration-300 hover:after:w-full"
            to="/contact"
          >
            Contact
          </Link>
        </nav>

        {/* Teacher Register Button (Desktop) */}
        <div className="hidden md:block">
          <button
            onClick={goToTeacherDashboard}
            className="custom-light-grey px-4 py-2 rounded-md hover:bg-gray-200 hover:text-black transition"
          >
            Register As a Teacher
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden focus:outline-none"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black-700 text-white space-y-4 py-4 px-6">
          <Link onClick={() => setIsMenuOpen(false)} to="/" className="block">
            Home
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/about" className="block">
            About
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/services" className="block">
            Services
          </Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/contact" className="block">
            Contact
          </Link>

          <button
            onClick={() => {
              setIsMenuOpen(false);
              goToTeacherDashboard();
            }}
            className="w-full mt-4 custom-light-grey px-4 py-2 rounded-md hover:bg-gray-200 hover:text-black transition"
          >
            Register As a Teacher
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
