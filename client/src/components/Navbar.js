import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-gray-900 text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={closeMenu}
            className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition"
          >
            Portfolio
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
            
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/dashboard" className="hover:text-blue-400 transition flex items-center">
                    <FaUser className="mr-1" /> Dashboard
                  </Link>
                )}
                <button 
                  onClick={handleLogout} 
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition flex items-center"
                >
                  <FaSignOutAlt className="mr-1" /> Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu} 
            className="md:hidden text-2xl hover:text-blue-400 transition"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fadeIn">
            <a 
              href="#home" 
              onClick={closeMenu} 
              className="block py-2 hover:text-blue-400 transition"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={closeMenu} 
              className="block py-2 hover:text-blue-400 transition"
            >
              About
            </a>
            <a 
              href="#skills" 
              onClick={closeMenu} 
              className="block py-2 hover:text-blue-400 transition"
            >
              Skills
            </a>
            <a 
              href="#projects" 
              onClick={closeMenu} 
              className="block py-2 hover:text-blue-400 transition"
            >
              Projects
            </a>
            <a 
              href="#contact" 
              onClick={closeMenu} 
              className="block py-2 hover:text-blue-400 transition"
            >
              Contact
            </a>
            
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link 
                    to="/dashboard" 
                    onClick={closeMenu} 
                    className="block py-2 hover:text-blue-400 transition"
                  >
                    Dashboard
                  </Link>
                )}
                <button 
                  onClick={handleLogout} 
                  className="block py-2 hover:text-blue-400 transition text-left w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                onClick={closeMenu} 
                className="block py-2 hover:text-blue-400 transition"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;