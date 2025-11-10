import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav aria-label="Main Navigation" className="w-full flex justify-between items-center p-6 bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="text-2xl font-bold text-blue-600">WanderLust</div>
      <ul className="flex gap-6 text-gray-700">
        <li>
          <Link to="/" className="hover:text-blue-600 cursor-pointer transition-colors duration-300">Home</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-600 cursor-pointer transition-colors duration-300">About</Link>
        </li>
        <li>
          <Link to="/packages" className="hover:text-blue-600 cursor-pointer transition-colors duration-300">Packages</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-600 cursor-pointer transition-colors duration-300">Contact</Link>
        </li>
        <li>
          <Link to="/booking" className="hover:text-blue-600 cursor-pointer transition-colors duration-300">Booking</Link>
        </li>
      </ul>
    </nav>
  );
}
