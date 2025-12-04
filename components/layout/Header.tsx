// src/components/layout/Header.tsx
import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Cpu, ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS, COMPANY_NAME } from "../../utils/constants";
import Button from "../common/Button";
import Container from "../common/Container";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const handleContactClick = () => {
    setIsOpen(false);
    navigate("/contact");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ease-in-out border-b ${
          scrolled || isOpen
            ? "bg-white/95 backdrop-blur-md border-gray-200 h-16 shadow-sm"
            : "bg-white border-transparent h-20"
        }`}
      >
        <Container className="h-full relative z-10">
          <div className="flex items-center justify-between h-full">
            {/* Left: Logo Section */}
            <div className="flex items-center h-full">
              <NavLink
                to="/"
                className="flex items-center gap-3 group h-full pr-8 md:border-r border-gray-100 relative z-50"
                onClick={() => setIsOpen(false)}
              >
                {/* Logo Box */}
                <div className="relative">
                  <div className="w-8 h-8 bg-brand-indigo flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Cpu size={18} strokeWidth={2} />
                  </div>
                  {/* Decorative corners */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-gray-400 group-hover:border-brand-indigo transition-colors"></div>
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-gray-400 group-hover:border-brand-indigo transition-colors"></div>
                </div>

                <div className="flex flex-col">
                  <span className="text-lg font-bold text-gray-900 tracking-tight leading-none uppercase">
                    {COMPANY_NAME}
                  </span>
                </div>
              </NavLink>

              {/* Desktop Nav Items */}
              <nav className="hidden md:flex items-center h-full pl-8">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `h-8 flex items-center px-4 mr-1 text-xs font-bold uppercase tracking-widest rounded-sm transition-all duration-300 relative overflow-hidden
                      ${
                        isActive
                          ? "text-brand-indigo bg-brand-indigo/5"
                          : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Right: CTA & Hamburger */}
            <div className="flex items-center gap-6 h-full">
              <div className="hidden md:block">
                <Button
                  size="sm"
                  className="rounded-none font-bold tracking-widest uppercase px-6 text-xs"
                  onClick={handleContactClick}
                >
                  Get Started
                </Button>
              </div>

              {/* Custom Hamburger Button - Animates to "X" */}
              <button
                className="md:hidden p-2 text-gray-900 hover:bg-gray-50 transition-colors h-full flex items-center justify-center w-16 border-l border-gray-100 relative z-50 outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                <div className="relative w-6 h-5 flex flex-col justify-between overflow-hidden">
                  {/* Top Line */}
                  <span
                    className={`block h-[2px] w-full bg-gray-900 transition-all duration-300 origin-left ${
                      isOpen ? "rotate-45 translate-y-[-1px]" : "rotate-0"
                    }`}
                  ></span>

                  {/* Middle Line */}
                  <span
                    className={`block h-[2px] w-full bg-gray-900 transition-all duration-300 ${
                      isOpen
                        ? "translate-x-full opacity-0"
                        : "translate-x-0 opacity-100"
                    }`}
                  ></span>

                  {/* Bottom Line */}
                  <span
                    className={`block h-[2px] w-full bg-gray-900 transition-all duration-300 origin-left ${
                      isOpen ? "-rotate-45 translate-y-[1px]" : "rotate-0"
                    }`}
                  ></span>
                </div>
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* --- PREMIUM MOBILE NAV OVERLAY --- */}
      <div
        className={`md:hidden fixed inset-0 z-50 bg-white transition-all duration-[600ms] cubic-bezier(0.22, 1, 0.36, 1) ${
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-[20px] opacity-0 pointer-events-none"
        }`}
        style={{ top: 0, paddingTop: "64px" }}
      >
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-40">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_3rem]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:3rem_100%]"></div>
        </div>

        <div className="flex flex-col h-full relative z-10 overflow-y-auto">
          {/* Menu Items */}
          <div className="flex-grow flex flex-col justify-center px-8 py-8 space-y-2">
            {NAV_ITEMS.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: `${100 + index * 50}ms` }}
                className={({ isActive }) =>
                  `group text-3xl font-black uppercase tracking-tighter py-3 flex items-center justify-between transition-all duration-500 border-b border-gray-100 ${
                    isOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  } ${
                    isActive
                      ? "text-brand-indigo"
                      : "text-gray-300 hover:text-gray-900"
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight
                  size={20}
                  className={`transition-transform duration-300 ${
                    item.path === location.pathname
                      ? "opacity-100 -rotate-45 text-brand-indigo"
                      : "opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gray-900"
                  }`}
                />
              </NavLink>
            ))}
          </div>

          {/* Premium Footer Info (Synced with Footer) */}
          <div className="bg-gray-50 border-t border-gray-200 p-8">
            <div
              className={`grid grid-cols-2 gap-8 mb-8 transition-all duration-700 delay-300 ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold text-brand-indigo uppercase tracking-widest mb-3">
                  <MapPin size={14} /> Coordinates
                </h4>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Bengaluru, Karnataka, IN
                  <br />
                  Tech Plaza, Suite 400
                </p>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold text-brand-indigo uppercase tracking-widest mb-3">
                  <Globe size={14} /> Connect
                </h4>
                <a
                  href="mailto:hello@nexiva.tech"
                  className="text-xs text-gray-600 font-medium hover:text-brand-indigo block mb-1"
                >
                  hello@nexiva.tech
                </a>
                <a
                  href="tel:+919591611607"
                  className="text-xs text-gray-600 font-medium hover:text-brand-indigo block flex items-center gap-1"
                >
                  +91 959 161 1607
                </a>
              </div>
            </div>

            <Button
              fullWidth
              className={`rounded-none py-4 uppercase font-bold tracking-widest text-sm transition-all duration-700 delay-500 ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              onClick={handleContactClick}
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
