import React from "react";
import {
  Check,
  ArrowRight,
  Cloud,
  Database,
  Shield,
  Cpu,
  Code,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import Button from "../components/common/Button";
import { SERVICES } from "../utils/constants";

// Reusable "Tech Node" Component
const SquareNode = () => (
  <div className="absolute -top-3 -right-3 z-40 flex items-center justify-center">
    {/* Crosshairs */}
    <div className="w-8 h-px bg-gray-400 absolute"></div>
    <div className="h-8 w-px bg-gray-400 absolute"></div>
    {/* The Node Itself */}
    <div className="w-3 h-3 bg-brand-indigo shadow-sm relative z-10 border border-white/20"></div>
  </div>
);

const Services: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-32 pb-24 bg-white relative overflow-hidden">
      {/* --- GLOBAL BACKGROUND & STRUCTURE LAYERS (Matches About Page) --- */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_4rem] opacity-40"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:4rem_100%] opacity-40"></div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gray-200 opacity-60"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-gray-200 opacity-60"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gray-200 opacity-60"></div>
      </div>

      <Container className="relative z-10">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          <Reveal>
            {/* Header Style: Line -> Text */}
            <div className="flex items-center gap-4 mb-8 opacity-80">
              <div className="w-12 h-px bg-brand-indigo"></div>
              <span className="font-mono text-sm text-brand-indigo font-bold tracking-widest uppercase">
                // Our Capabilities
              </span>
            </div>

            <div className="relative mb-10">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-none relative z-10">
                Engineering the <br />
                <span className="text-brand-indigo">Future of Enterprise</span>
                <span>.</span>
              </h1>
              {/* Blue Underline */}
              <div className="absolute -bottom-6 left-0 w-32 h-1.5 bg-black"></div>
            </div>

            {/* Architectural Paragraph */}
            <div className="flex gap-6 relative">
              <div className="flex flex-col items-center mt-2">
                <div className="w-3 h-3 bg-brand-indigo flex-shrink-0 relative z-10"></div>
                <div className="w-px h-full bg-gray-400 mt-[-1px] opacity-60"></div>
              </div>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg pb-4 relative z-10">
                We provide end-to-end technology services designed to build
                resilient infrastructure and innovative digital products.
              </p>
              {/* Right vertical line for text block */}
              <div className="absolute top-0 right-0 w-px h-full bg-gray-200 hidden lg:block"></div>
            </div>
          </Reveal>

          {/* Right Side: Engineering Schematic Visualization */}
          <div className="relative hidden lg:block h-[500px] pointer-events-none select-none">
            <Reveal delay={0.2} className="h-full w-full">
              <div className="absolute inset-0">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Expansion Lines */}
                  <div className="absolute inset-0 flex items-center justify-center z-0">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                    <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
                  </div>

                  {/* The Core Hub */}
                  <div className="relative z-20 bg-white border-2 border-gray-200 p-8 flex flex-col items-center justify-center w-56 aspect-square shadow-sm">
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="mb-4 text-brand-indigo">
                        <Cpu size={40} strokeWidth={1.2} />
                      </div>
                      <div className="font-bold text-gray-900 uppercase tracking-widest text-sm text-center">
                        Nexiva Core
                      </div>
                      <div className="w-12 h-px bg-gray-300 my-3"></div>
                      <div className="font-mono text-[10px] text-gray-500 uppercase tracking-tight text-center">
                        Central Intelligence
                      </div>
                    </div>
                    {/* Industrial Corner Accents */}
                    <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-gray-900"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-gray-900"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-gray-900"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-gray-900"></div>
                  </div>

                  {/* Satellite Services Visualization (Preserved from original) */}
                  {/* Cloud Infra */}
                  <div className="absolute top-16 left-12 z-10">
                    <div className="bg-white border border-gray-200 p-3 shadow-sm flex items-center gap-3 w-48 border-l-2 border-l-gray-900">
                      <Cloud size={18} className="text-gray-500" />
                      <div>
                        <div className="font-mono text-[10px] font-bold text-gray-800 uppercase">
                          Cloud Infra
                        </div>
                        <div className="text-[9px] text-gray-400 font-mono">
                          AWS / Azure
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-full left-1/2 w-px h-16 bg-gray-300 -z-10"></div>
                    <div className="absolute top-[calc(100%+4rem)] left-1/2 w-[calc(50vw-12rem)] h-px bg-gray-300 -z-10 origin-left"></div>
                    <svg className="absolute top-full left-1/2 w-32 h-32 -z-10 pointer-events-none overflow-visible">
                      <path
                        d="M 0 0 L 0 60 L 100 100"
                        fill="none"
                        stroke="#d1d5db"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* Cyber Security */}
                  <div className="absolute top-24 right-16 z-10">
                    <div className="bg-white border border-gray-200 p-3 shadow-sm flex items-center gap-3 w-48 border-r-2 border-r-brand-indigo">
                      <Shield size={18} className="text-gray-500" />
                      <div>
                        <div className="font-mono text-[10px] font-bold text-gray-800 uppercase">
                          Cyber Security
                        </div>
                        <div className="text-[9px] text-gray-400 font-mono">
                          Zero Trust
                        </div>
                      </div>
                    </div>
                    <svg className="absolute top-full right-1/2 w-32 h-32 -z-10 pointer-events-none overflow-visible transform scale-x-[-1]">
                      <path
                        d="M 0 0 L 0 40 L 80 80"
                        fill="none"
                        stroke="#d1d5db"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* Data Analytics */}
                  <div className="absolute bottom-20 right-12 z-10">
                    <div className="bg-white border border-gray-200 p-3 shadow-sm flex items-center justify-end gap-3 w-48 border-r-2 border-r-gray-900">
                      <div>
                        <div className="font-mono text-[10px] font-bold text-gray-800 uppercase text-right">
                          Data Analytics
                        </div>
                        <div className="text-[9px] text-gray-400 font-mono text-right">
                          Pipelines & BI
                        </div>
                      </div>
                      <Database size={18} className="text-gray-500" />
                    </div>
                    <svg className="absolute bottom-full right-1/2 w-32 h-32 -z-10 pointer-events-none overflow-visible transform scale-[-1]">
                      <path
                        d="M 0 0 L 0 40 L 80 80"
                        fill="none"
                        stroke="#d1d5db"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* Custom Software */}
                  <div className="absolute bottom-16 left-20 z-10">
                    <div className="bg-white border border-gray-200 p-3 shadow-sm flex items-center gap-3 w-48 border-l-2 border-l-brand-indigo">
                      <Code size={18} className="text-gray-500" />
                      <div>
                        <div className="font-mono text-[10px] font-bold text-gray-800 uppercase">
                          Custom Soft.
                        </div>
                        <div className="text-[9px] text-gray-400 font-mono">
                          Full Stack
                        </div>
                      </div>
                    </div>
                    <svg className="absolute bottom-full left-1/2 w-32 h-32 -z-10 pointer-events-none overflow-visible transform scale-y-[-1]">
                      <path
                        d="M 0 0 L 0 50 L 80 90"
                        fill="none"
                        stroke="#d1d5db"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            const Icon = service.icon;

            return (
              <Reveal key={service.id} className="group relative">
                {/* Horizontal Section Divider Line - connects to global grid */}
                {index !== 0 && (
                  <div className="absolute top-0 left-0 w-full h-px bg-gray-200 opacity-60"></div>
                )}

                <div
                  className={`py-24 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center ${
                    !isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 relative z-10">
                    {/* Massive Watermark Number */}
                    <div
                      className={`absolute -top-20 ${
                        !isEven ? "-right-10 text-right" : "-left-10 text-left"
                      } -z-10 select-none pointer-events-none`}
                    >
                      <span className="text-[200px] leading-none font-black text-gray-100/80 font-sans tracking-tighter">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="relative z-10 pt-4">
                      {/* Icon and Title */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-brand-indigo">
                          <Icon size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="font-mono text-sm font-bold text-brand-indigo uppercase tracking-wider">
                          {service.title}
                        </h3>
                      </div>

                      <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                        {service.title}
                      </h2>

                      <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
                        {service.description}
                      </p>

                      {/* Feature List */}
                      <ul className="space-y-3 mb-10 border-l border-gray-200 pl-6 bg-white/50 backdrop-blur-sm p-4">
                        {[
                          "Strategic Implementation",
                          "24/7 Monitoring & Support",
                          "Scalable Architecture",
                        ].map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-3 text-gray-700"
                          >
                            <div className="w-4 h-4 rounded-full bg-brand-indigo flex items-center justify-center flex-shrink-0">
                              <Check size={10} className="text-white" />
                            </div>
                            <span className="text-sm font-bold uppercase tracking-wide text-gray-500">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Boxy Button */}
                      <div className="relative inline-block group/btn">
                        {/* Top-Left Corner Line */}
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-brand-indigo transition-all duration-300 group-hover/btn:w-5 group-hover/btn:h-5"></div>
                        {/* Bottom-Right Corner Line */}
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-brand-indigo transition-all duration-300 group-hover/btn:w-5 group-hover/btn:h-5"></div>

                        <Button
                          className="bg-brand-indigo text-white border-none rounded-none px-8 py-4 font-bold tracking-widest uppercase relative z-10 hover:bg-brand-indigo/95 transition-colors"
                          onClick={() => navigate(`/services/${service.id}`)}
                        >
                          Explore Solution{" "}
                          <ArrowRight size={16} className="ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Image Side - UPDATED TO MATCH REFERENCE */}
                  <div className="w-full lg:w-1/2 relative z-10">
                    <div className="relative p-2">
                      {" "}
                      {/* Tiny padding for offset */}
                      {/* 1. Purple Node */}
                      <SquareNode />
                      {/* 2. Offset Border (The 'Boxy' Effect) */}
                      <div className="absolute -top-2 -left-2 w-full h-full border border-gray-300 z-0 group-hover:border-brand-indigo/50 transition-colors duration-500"></div>
                      <div className="relative overflow-hidden bg-gray-200 aspect-square border border-gray-200 z-10 shadow-lg">
                        {/* 3. Vertical Line Markers inside image */}
                        <div className="absolute top-0 right-12 h-1/3 flex flex-col items-center z-20">
                          <div className="w-px h-full bg-gray-400 opacity-60"></div>
                        </div>
                        <div className="absolute bottom-0 left-12 h-1/3 flex flex-col items-center z-20">
                          <div className="w-px h-full bg-gray-400 opacity-60"></div>
                        </div>

                        <img
                          src={service.imageUrl}
                          alt={service.title}
                          className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:scale-105"
                        />

                        {/* Inner Border Line */}
                        <div className="absolute inset-0 border border-white/10 z-20 pointer-events-none"></div>

                        {/* Floating Tag - Repositioned inside the box */}
                        <div className="absolute bottom-0 right-0 bg-white/95 backdrop-blur-md px-5 py-3 border-l-4 border-brand-indigo z-30">
                          <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">
                            {service.tags[0]}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default Services;
