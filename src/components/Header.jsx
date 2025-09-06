// src/components/Header.jsx

import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; 

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 via-pink-500 to-purple-600"></div>
          <span className="font-bold text-xl text-gray-800">Topmind Care</span>
        </div>
        <div className="hidden md:flex items-center space-x-6 font-bold">
          <a
            href="#why"
            className="text-gray-600 hover:text-purple-600 transition-colors duration-300"
          >
            Why
          </a>
          <a
            href="#programs"
            className="text-gray-600 hover:text-purple-600 transition-colors duration-300"
          >
            Programs
          </a>
          <a
            href="#features"
            className="text-gray-600 hover:text-purple-600 transition-colors duration-300"
          >
            Features
          </a>
          <a
            href="#parents"
            className="text-gray-600 hover:text-purple-600 transition-colors duration-300"
          >
            For Parents
          </a>
          <a
            href="#faq"
            className="text-gray-600 hover:text-purple-600 transition-colors duration-300"
          >
            FAQ
          </a>

          <div className="hidden md:block">
            <button className="bg-purple-600 text-white font-bold py-2 px-6 rounded-full hover:bg-purple-700 transition-colors duration-300">
              Start Free
            </button>
          </div>
        </div>

        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-800 focus:outline-none"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 flex flex-col space-y-4">
            <a
              href="#why"
              className="block text-gray-600 hover:text-purple-600"
            >
              Why
            </a>
            <a
              href="#programs"
              className="block text-gray-600 hover:text-purple-600"
            >
              Programs
            </a>
            <a
              href="#features"
              className="block text-gray-600 hover:text-purple-600"
            >
              Features
            </a>
            <a
              href="#parents"
              className="block text-gray-600 hover:text-purple-600"
            >
              For Parents
            </a>
            <a
              href="#faq"
              className="block text-gray-600 hover:text-purple-600"
            >
              FAQ
            </a>
            <button className="w-full bg-purple-600 text-white font-bold py-2 px-6 rounded-full hover:bg-purple-700 transition-colors duration-300">
              Start Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
