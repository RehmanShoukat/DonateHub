import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuth, handleLogout } = useAuthContext();

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 w-full">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <i className="fas fa-utensils text-green-600 text-2xl sm:text-3xl"></i>
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 tracking-tight">
              DonateHub
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-green-600 focus:outline-none p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <i className="fas fa-times"></i> : <i className="fas fa-bars"></i>}
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-3 lg:space-x-5 text-sm lg:text-base font-medium text-green-600">
            <li className="relative group">
              <Link to="/" className="hover:text-green-800 transition-colors duration-300 py-2">
                Home
              </Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link to="/about" className="hover:text-green-800 transition-colors duration-300 py-2">
                About
              </Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link to="/service" className="hover:text-green-800 transition-colors duration-300 py-2">
                Services
              </Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link to="/gallery" className="hover:text-green-800 transition-colors duration-300 py-2">
                Gallery
              </Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group">
              <Link to="/contact" className="hover:text-green-800 transition-colors duration-300 py-2">
                Contact
              </Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </li>

            {!isAuth ? (
              <>
                <li>
                  <Link 
                    to="/auth/login" 
                    className="px-3 lg:px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300 text-sm lg:text-base"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/auth/register" 
                    className="px-3 lg:px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300 text-sm lg:text-base"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link 
                    to="/dashboard/donor" 
                    className="px-3 lg:px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 text-sm lg:text-base"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button 
                    onClick={handleLogout} 
                    className="px-3 lg:px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 text-sm lg:text-base"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-100">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-3">
              <Link 
                to="/" 
                className="text-green-600 font-medium py-2 hover:text-green-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="text-green-600 font-medium py-2 hover:text-green-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/service" 
                className="text-green-600 font-medium py-2 hover:text-green-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/gallery" 
                className="text-green-600 font-medium py-2 hover:text-green-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link 
                to="/contact" 
                className="text-green-600 font-medium py-2 hover:text-green-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              
              <hr className="border-gray-200 my-2" />
              
              {!isAuth ? (
                <>
                  <Link 
                    to="/auth/login" 
                    className="px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 text-center"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/auth/register" 
                    className="px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 text-center"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/dashboard/donor" 
                    className="px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 text-center"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }} 
                    className="px-4 py-2 rounded-full border-2 border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300 w-full"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}