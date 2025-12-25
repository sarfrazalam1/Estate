import { useEffect, useState } from "react";
import { assets } from "../assets/assets.js";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  // Detect scroll to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // threshold: 50px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          scrolled ? "bg-black/65 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Navbar content */}
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32">
          <img src={assets.logo} alt="Logo" />

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-7 text-white">
            {["Home", "About", "Projects", "Testimonials"].map((item) => (
              <li key={item}>
                <a href={`#${item}`} className="group relative cursor-pointer">
                  {item}
                  <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <button className="hidden md:block active:scale-95 transition bg-white px-8 py-2 rounded-full">
            Sign Up
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setShowMobileMenu(true)}
            aria-label="Open menu"
            aria-expanded={showMobileMenu}
            className="md:hidden"
          >
            <img
              src={assets.menu_icon}
              className="w-7 cursor-pointer"
              alt="Menu"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay (separate from scroll logic) */}
      <div
        className={`md:hidden fixed inset-0 transform transition-transform duration-300 ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        } bg-white text-black z-50`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button
            onClick={() => setShowMobileMenu(false)}
            aria-label="Close menu"
          >
            <img src={assets.cross_icon} className="w-6" alt="Close" />
          </button>
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col items-center gap-6 mt-10 text-lg font-medium">
          {["Home", "About", "Projects", "Testimonials"].map((item) => (
            <li key={item}>
              <a
                onClick={() => setShowMobileMenu(false)}
                href={`#${item}`}
                className="px-4 py-2 rounded-full inline-block cursor-pointer hover:text-gray-600"
              >
                {item}
              </a>
            </li>
          ))}
          <button
            onClick={() => setShowMobileMenu(false)}
            className="mt-8 bg-black text-white px-8 py-2 rounded-full active:scale-95 transition"
          >
            Sign Up
          </button>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
