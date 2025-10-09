import { useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useLocation } from "react-router";

const Navbar = ({ setShowLogin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { id: "home", label: "Home", path: "/" },
    { id: "menu", label: "Menu", path: "/menu" },
    { id: "mobile", label: "Mobile App", path: "/mobile" },
    { id: "contact", label: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="flex justify-between items-center p-4 w-[90%] mx-auto">
        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="Logo" className="w-24 md:w-28 cursor-pointer" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-sans">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={`relative cursor-pointer pb-1 transition-colors duration-300 ${
                  location.pathname === item.path
                    ? "text-blue-700 font-semibold after:w-full"
                    : "text-gray-700 hover:text-blue-500 after:w-0 hover:after:w-full"
                }
                after:content-[''] after:absolute after:left-0 after:-bottom-0.5
                after:h-[2px] after:bg-blue-700 after:transition-all after:duration-300`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex gap-4 items-center">
          <img className="w-6 h-6 cursor-pointer" src={assets.search_icon} alt="Search" />
          <div className="relative cursor-pointer">
            <NavLink to="/cart">
              <img className="w-6 h-6" src={assets.basket_icon} alt="Cart" />
            </NavLink>
            <div className="absolute -top-2 -right-2 bg-blue-700 w-3 h-3 rounded-full"></div>
          </div>
          <button
            onClick={() => setShowLogin(true)}
            className="bg-primary text-blue-700 border hover:bg-teal-200 transition-all duration-500 px-4 py-2 rounded"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden flex flex-col gap-1 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-6 h-[2px] bg-black"></div>
          <div className="w-6 h-[2px] bg-black"></div>
          <div className="w-6 h-[2px] bg-black"></div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md animate-slideDown">
          <ul className="flex flex-col items-center gap-4 py-4 font-sans">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`cursor-pointer transition-colors duration-300 ${
                    location.pathname === item.path
                      ? "text-blue-700 font-semibold"
                      : "text-gray-700 hover:text-blue-500"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <button
              onClick={() => {
                setShowLogin(true);
                setIsOpen(false);
              }}
              className="bg-primary text-blue-700 border hover:bg-teal-200 transition-all duration-500 px-4 py-2 rounded"
            >
              Sign In
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
