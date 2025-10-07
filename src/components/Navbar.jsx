import { useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle

  const navItems = [
    { id: "home", label: "Home" },
    { id: "menu", label: "Menu" },
    { id: "mobile", label: "Mobile App" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="flex justify-between items-center p-4 w-[90%] mx-auto">
        {/* Logo */}
        <img src={assets.logo} alt="Logo" className="w-28" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-sans">
          {navItems.map((item) => (
            <li
              key={item.id}
              onClick={() => setMenu(item.id)}
              className={`relative cursor-pointer pb-1 transition-colors duration-300
                ${
                  menu === item.id
                    ? "text-blue-700 font-semibold after:w-full"
                    : "text-gray-700 hover:text-blue-500 after:w-0 hover:after:w-full"
                }
                after:content-[''] after:absolute after:left-0 after:-bottom-0.5
                after:h-[2px] after:bg-blue-700 after:transition-all after:duration-300`}
            >
              {item.label}
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex gap-4 items-center">
          <img className="w-6 h-6 cursor-pointer" src={assets.search_icon} alt="Search" />
          <div className="relative cursor-pointer">
            <img className="w-6 h-6" src={assets.basket_icon} alt="Cart" />
            <div className="absolute -top-2 -right-2 bg-blue-700 w-3 h-3 rounded-full"></div>
          </div>
          <button className="bg-primary text-blue-700 border hover:bg-teal-200 transition-all duration-500 px-4 py-2 rounded">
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

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col items-center gap-4 py-4 font-sans">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => {
                  setMenu(item.id);
                  setIsOpen(false);
                }}
                className={`cursor-pointer transition-colors duration-300 ${
                  menu === item.id ? "text-blue-700 font-semibold" : "text-gray-700 hover:text-blue-500"
                }`}
              >
                {item.label}
              </li>
            ))}
            <button className="bg-primary text-blue-700 border hover:bg-teal-200 transition-all duration-500 px-4 py-2 rounded">
              Sign In
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
