import React from "react";
import { NavLink } from "react-router-dom";
import {
  Cpu,
  Twitter,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { COMPANY_NAME, NAV_ITEMS } from "../../utils/constants";
import Container from "../common/Container";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-20 pb-10 border-t border-gray-800 relative overflow-hidden">
      {/* --- BACKGROUND GRID PATTERN (White lines on Dark) --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
      </div>

      {/* [REMOVED] Decorative Top Node (Vertical line) */}

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-indigo flex items-center justify-center text-white shadow-sm">
                <Cpu size={20} strokeWidth={2} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight uppercase leading-none text-white">
                  {COMPANY_NAME}
                </span>
                <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">
                  Infrastructure Solutions
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Empowering enterprises with next-generation cloud infrastructure,
              security audits, and digital transformation protocols.
            </p>
            <div className="flex gap-4 pt-2">
              {[Twitter, Linkedin, Github].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center border border-gray-800 bg-gray-900 text-gray-400 hover:text-white hover:border-brand-indigo hover:bg-brand-indigo transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer (Span 1) */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Quick Links (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-indigo"></span>
              Company
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className="text-gray-400 hover:text-brand-indigo transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 transition-all duration-300 h-px bg-brand-indigo"></span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-brand-indigo transition-colors text-sm font-medium flex items-center gap-2 group"
                >
                  {/* Added this span to match the alignment of the items above */}
                  <span className="w-0 group-hover:w-2 transition-all duration-300 h-px bg-brand-indigo"></span>
                  Careers{" "}
                  <span className="text-[10px] font-bold bg-gray-800 text-gray-300 border border-gray-700 px-1.5 py-0.5 uppercase tracking-wide">
                    Hiring
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Services (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-indigo"></span>
              Modules
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                "Cloud Architecture",
                "Cybersecurity",
                "Custom Dev",
                "Data Analytics",
                "IoT Solutions",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="hover:text-brand-indigo transition-colors flex items-center gap-1 group"
                  >
                    {service}
                    <ArrowUpRight
                      size={10}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-indigo"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (Span 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-indigo"></span>
              Coordinates
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3 group">
                <MapPin size={16} className="mt-1 text-brand-indigo shrink-0" />
                <span className="group-hover:text-white transition-colors">
                  Bengaluru, Karnataka, IN
                  <br />
                  Tech Plaza, Suite 400
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone size={16} className="text-brand-indigo shrink-0" />
                <span className="group-hover:text-white transition-colors font-mono">
                  +91 959 161 1607
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail size={16} className="text-brand-indigo shrink-0" />
                <span className="group-hover:text-white transition-colors">
                  hello@nexiva.tech
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        {/* Removed 'border-t border-gray-800' from the className below */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="text-gray-400">
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights
            reserved.
          </div>

          <div className="flex gap-6 text-gray-400 font-medium">
            <a href="#" className="hover:text-brand-indigo transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-brand-indigo transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-brand-indigo transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
