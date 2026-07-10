import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';


const Navbar = () => {
  const [activeSection, setActiveSection] = useState('Home');

//   const handleClick = (section, ref) => {
//     setActiveSection(section);
//     ref.current?.focus(); // Optional for keyboard accessibility
//     ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); // Scrolls into view
// };

  // State to manage the mobile menu's visibility
  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle the mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // Effect to disable body scroll when the mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to reset the style when the component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);


  // Navigation links data
  const navLinks = [
    { id: 1, title: 'Home', href: '#home' },
    { id: 2, title: 'About', href: '#about' },
    { id: 3, title: 'Portfolio', href: '#portfolio' },
    { id: 4, title: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Main navigation bar */}
      <nav className="bg-black bg-opacity-80 backdrop-blur-md shadow-lg p-4  fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto flex justify-between items-center">
          
          {/* Brand/Logo with a glowing effect */}
          <div className="text-2xl font-bold">
            <a href="#home" className="px-5 py-2 text-purple-300 text-xl font-semibold border-2 border-purple-400 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:shadow-[0_0_25px_rgba(168,85,247,0.9)] transition-shadow duration-300 ease-in-out">
             Walepython Dev
            </a>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8 mr-16">
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(link.title);
                    const target = document.querySelector(link.href);
                    target?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`pb-1 text-lg ${
                    activeSection === link.title
                      ? 'text-purple-400 border-b-2 border-purple-500'
                      : 'text-gray-300 hover:text-purple-400 transition-colors duration-300'
                  }`}
                    >
                      {link.title}
                    </a>
              </li>
            ))}
          </ul>

          {/* Hamburger Icon for mobile */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-300 focus:outline-none">
              <FaBars size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-black bg-opacity-95 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-500 ease-in-out z-40`}
      >
        {/* Close Button inside the mobile menu */}
        <div className="flex justify-end p-4">
          <button onClick={toggleMenu} className="text-gray-300 focus:outline-none mt-4 mr-2">
            <FaTimes size={32} />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col items-center justify-center h-full space-y-10 -mt-20">
          {navLinks.map(link => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={toggleMenu} // Close menu on link click
                className="text-gray-300 hover:text-purple-400 text-3xl font-semibold transition-colors duration-300"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;