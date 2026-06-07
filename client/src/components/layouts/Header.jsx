import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/sign-in");
  };

  const NavLinks = () => (
    <>
      <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
        Home
      </Link>
      <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
        Features
      </Link>
      <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
        Pricing
      </Link>
      <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
        Contact
      </Link>
    </>
  );

  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white">
            MyApp
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <NavLinks />
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <HeaderRight />
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-700 dark:text-gray-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <div className="flex flex-col gap-3">
              <NavLinks />
            </div>

            <div className="pt-3 flex flex-col gap-2">
              {!user ? (
                <>
                  <Link to="/sign-in" onClick={() => setIsOpen(false)}>
                    Sign In
                  </Link>
                  <Link
                    to="/sign-up"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white text-center"
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left text-red-500"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;



const HeaderRight = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  
  const handleLogout = async () => {
    await logout();
    navigate("/sign-in");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) {
    return (
      <>
        <Link to="/sign-in" className="text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
          Sign In
        </Link>
        <Link
          to="/sign-up"
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm transition"
        >
          Get Started
        </Link>
      </>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* Profile button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 
                   flex items-center justify-center text-sm font-semibold 
                   hover:bg-gray-300 dark:hover:bg-gray-700 transition"
      >
        {user?.name?.charAt(0)?.toUpperCase() || "U"}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 
                        bg-white dark:bg-gray-900 
                        border border-gray-200 dark:border-gray-800 
                        rounded-xl shadow-lg py-2 z-50
                        animate-in fade-in zoom-in-95 duration-100">
          
          {/* User info (nice touch) */}
          <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-800">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {user?.name || "User"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user?.email}
            </p>
          </div>

          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm 
                       text-gray-700 dark:text-gray-300
                       hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/meetings"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm 
                       text-gray-700 dark:text-gray-300
                       hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            Meetings
          </Link>

          <div className="border-t border-gray-200 dark:border-gray-800 my-1" />

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm 
                       text-red-600 dark:text-red-400
                       hover:bg-red-50 dark:hover:bg-red-900/20 transition"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};


