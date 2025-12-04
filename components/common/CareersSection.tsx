import React from "react";
import { Zap, Globe, Cpu, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SquareNode from "./SquareNode";

const CareersSection: React.FC = () => {
  // Static data for "Why Nexiva?"
  const activeData = {
    theme: "Benefits",
    title: (
      <>
        Why <span className="text-brand-indigo">Nexiva?</span>
      </>
    ),
    description:
      "We are rewriting the rules of engagement. Step into an ecosystem designed for pure impact, where your code shapes the future of infrastructure.",
    grid: [
      {
        icon: Zap,
        title: "High Impact",
        desc: "Mission-critical infrastructure for Fortune 500s.",
      },
      {
        icon: Globe,
        title: "Remote First",
        desc: "Output over hours. Work from anywhere in the world.",
      },
      {
        icon: Cpu,
        title: "Innovation",
        desc: "Dedicated R&D time to push boundaries.",
      },
      {
        icon: ArrowRight,
        title: "Join Us",
        desc: "See our open positions below.",
        isAction: true,
      },
    ],
  };

  return (
    <div className="mb-24 md:mb-40 relative">
      <Reveal>
        {/* Container: Solid white background */}
        <div className="bg-white border-y border-gray-200 relative overflow-hidden">
          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:h-[500px]">
            {/* --- LEFT SIDE: Context --- */}
            <div className="lg:col-span-4 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col justify-center relative text-center lg:text-left">
              <SquareNode className="-top-2 -left-2 rotate-180 hidden lg:block text-brand-indigo" />

              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  {activeData.title}
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-8">
                  {activeData.description}
                </p>

                <div className="flex items-center justify-center lg:justify-start gap-2 text-brand-indigo font-bold text-sm uppercase tracking-widest">
                  <div className="w-8 h-px bg-brand-indigo"></div>
                  {activeData.theme}
                </div>
              </div>
            </div>

            {/* --- RIGHT SIDE: Static Grid --- */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 bg-white">
              {activeData.grid.map((item, i) => (
                <div
                  key={i}
                  className={`
                    relative group p-8 lg:p-10 transition-all duration-300 ease-in-out
                    flex flex-col h-full bg-white
                    /* Border Logic */
                    border-gray-200
                    border-b last:border-b-0 
                    md:border-b md:[&:nth-child(3)]:border-b-0 md:[&:nth-child(4)]:border-b-0
                    md:border-r md:[&:nth-child(2)]:border-r-0 md:[&:nth-child(4)]:border-r-0
                    
                    /* Hover Effect */
                    hover:bg-gray-50
                  `}
                >
                  <div
                    className={`mb-4 md:mb-6 ${
                      item.isAction ? "text-gray-900" : "text-brand-indigo"
                    }`}
                  >
                    <item.icon
                      size={28}
                      className="md:w-8 md:h-8"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed break-words flex-1">
                    {item.desc}
                  </p>

                  {/* Violet Accent Bar on Hover */}
                  {!item.isAction && (
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-indigo group-hover:w-full transition-all duration-500 ease-out"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default CareersSection;
