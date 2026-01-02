import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
   <footer className="bg-black text-white py-12 shadow-lg">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">

        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Event Registration</h2>
          <p className="text-gray-400">
            Register for events as a Student or Teacher. Stay updated with upcoming events and manage your registrations easily.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-500 transition-colors duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-500 transition-colors duration-300">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-blue-500 transition-colors duration-300">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-500 transition-colors duration-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <p className="text-gray-400">Email: info@eventregistration.com</p>
          <p className="text-gray-400">Phone: +92 300 1234567</p>
          <div className="flex mt-4 space-x-4">
            <a href="#" className="hover:text-blue-500 transition-colors duration-300 text-2xl">🌐</a>
            <a href="#" className="hover:text-blue-500 transition-colors duration-300 text-2xl">📘</a>
            <a href="#" className="hover:text-blue-500 transition-colors duration-300 text-2xl">🐦</a>
          </div>
        </div>

      </div>

      {/* Bottom Note */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Event Registration System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
