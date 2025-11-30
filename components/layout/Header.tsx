import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Cpu, ArrowRight } from "lucide-react";
import { NAV_ITEMS, COMPANY_NAME } from "../../utils/constants";
import Button from "../common/Button";
import Container from "../common/Container";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-gray-200 ${
          scrolled ? "bg-white/95 backdrop-blur-md h-16" : "bg-white h-20"
        }`}
      >
        {/* Subtle Tech Grid Background Pattern - Updated to 3rem to match other pages */}
     

        <Container className="h-full relative z-10">
          <div className="flex items-center justify-between h-full">
            {/* Left: Logo Section */}
            <div className="flex items-center h-full">
              <NavLink
                to="/"
                className="flex items-center gap-3 group h-full pr-8 border-r border-gray-100 relative"
              >
                {/* Reverse Color Logo Box with Tech Corners */}
                <div className="relative">
                  <div className="w-8 h-8 bg-brand-indigo flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Cpu size={18} strokeWidth={2} />
                  </div>
                  {/* Decorative corners for tech feel */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-gray-400 group-hover:border-brand-indigo transition-colors"></div>
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-gray-400 group-hover:border-brand-indigo transition-colors"></div>
                </div>

                <div className="flex flex-col">
                  <span className="text-lg font-bold text-gray-900 tracking-tight leading-none uppercase">
                    {COMPANY_NAME}
                  </span>
                </div>
              </NavLink>

              {/* Desktop Nav Items - Grid Style */}
              <nav className="hidden md:flex items-center h-full">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `h-full flex items-center px-6 text-xs font-bold uppercase tracking-widest border-r border-gray-100 relative group overflow-hidden transition-all duration-300
                        ${
                          isActive
                            ? "text-brand-indigo bg-gray-50 shadow-[inset_0_2px_0_0_#4f46e5]" // Top highlight when active
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-50/50"
                        }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Right: CTA */}
            <div className="flex items-center gap-6 h-full">
              <div className="hidden md:block">
                <Button
                  size="sm"
                  className="rounded-none font-bold tracking-widest uppercase px-6 text-xs"
                  onClick={() => (window.location.hash = "#/contact")}
                >
                  Get Started
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-4 border-l border-gray-100 text-gray-900 hover:bg-gray-50 transition-colors h-full flex items-center justify-center w-16"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Nav Overlay */}
      <div
        className={`md:hidden fixed top-[64px] left-0 right-0 bg-white border-b border-gray-200 shadow-2xl transition-all duration-300 overflow-hidden z-40 ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ top: scrolled ? "64px" : "80px" }} // Adjust top based on header height
      >
        <div className="flex flex-col">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-widest py-5 px-8 border-b border-gray-100 hover:bg-gray-50 transition-colors flex justify-between items-center ${
                  isActive
                    ? "text-brand-indigo bg-gray-50/50 border-l-4 border-l-brand-indigo"
                    : "text-gray-600 border-l-4 border-l-transparent"
                }`
              }
            >
              {item.label}
              <ArrowRight
                size={14}
                className="opacity-0 group-hover:opacity-100"
              />
            </NavLink>
          ))}
          <div className="p-6 bg-gray-50">
            <Button
              fullWidth
              className="rounded-none py-4 uppercase font-bold tracking-widest text-xs"
              onClick={() => {
                setIsOpen(false);
                window.location.hash = "#/contact";
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
