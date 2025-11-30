import React from "react";
import { Server, Globe, Activity } from "lucide-react";

// Types for our City Nodes
interface CityNode {
  id: string;
  label: string;
  x: number; // Percentage (0-100)
  y: number; // Percentage (0-100)
  type: "hq" | "regional" | "global";
}

const CITIES: CityNode[] = [
  { id: "DEL", label: "New Delhi", x: 50, y: 15, type: "regional" },
  { id: "BOM", label: "Mumbai", x: 20, y: 45, type: "regional" },
  { id: "CCU", label: "Kolkata", x: 80, y: 35, type: "regional" },
  { id: "BLR", label: "Bengaluru (HQ)", x: 45, y: 75, type: "hq" },
  { id: "MAA", label: "Chennai", x: 60, y: 80, type: "regional" },
  { id: "COK", label: "Kochi", x: 35, y: 88, type: "regional" }, // Added Kerala Node
];

const IndiaNetworkMap: React.FC = () => {
  return (
    <div className="relative w-full h-[500px] group select-none flex items-center justify-center overflow-visible">
      {/* --- 1. DECORATIVE BACKGROUND GRID --- */}
      {/* Digital Grid (Perspective Floor) - Subtle Gray Lines floating in space */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Vertical Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,#f3f4f6_1px,transparent_1px)] bg-[size:3rem_100%]"></div>
        {/* Horizontal Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,#f3f4f6_1px,transparent_1px)] bg-[size:100%_3rem]"></div>
      </div>

      {/* Floating Particles - Subtle dots */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gray-300 rounded-full opacity-50 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 3 + 3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* --- 2. THE NETWORK VISUALIZATION --- */}
      <div className="relative w-full h-full max-w-lg mx-auto">
        {/* SVG LAYER FOR LINES */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
          {/* Draw lines from HQ (BLR) to all others */}
          {CITIES.filter((c) => c.type !== "hq").map((city) => {
            const hq = CITIES.find((c) => c.type === "hq")!;
            return (
              <React.Fragment key={`line-${city.id}`}>
                {/* Static Line */}
                <line
                  x1={`${hq.x}%`}
                  y1={`${hq.y}%`}
                  x2={`${city.x}%`}
                  y2={`${city.y}%`}
                  stroke="#e5e7eb"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Animated Data Packet */}
                <circle r="2" fill="#6366f1">
                  <animate
                    attributeName="opacity"
                    values="0;1;0"
                    dur="3s"
                    repeatCount="indefinite"
                    begin={`${Math.random()}s`}
                  />
                  <animateMotion
                    dur="3s"
                    repeatCount="indefinite"
                    path={`M ${hq.x * 5.12} ${hq.y * 5} L ${city.x * 5.12} ${
                      city.y * 5
                    }`}
                  />
                </circle>
              </React.Fragment>
            );
          })}
        </svg>

        {/* --- NODE MARKERS (HTML Elements) --- */}
        {CITIES.map((city) => (
          <div
            key={city.id}
            className="absolute flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2 group/node cursor-pointer"
            style={{ left: `${city.x}%`, top: `${city.y}%` }}
          >
            {/* Tooltip/Label - No Box, Just Text */}
            <div
              className={`
                mb-2 flex items-center gap-2 transition-all duration-300
                ${
                  city.type === "hq"
                    ? "text-brand-indigo scale-110 drop-shadow-sm"
                    : "text-gray-400 group-hover/node:text-brand-indigo group-hover/node:scale-105"
                }
            `}
            >
              {city.type === "hq" ? (
                <Server size={14} />
              ) : city.type === "global" ? (
                <Globe size={12} />
              ) : (
                <Activity size={12} />
              )}
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                {city.label}
              </span>
            </div>

            {/* Dot Graphic */}
            <div className="relative">
              {/* Pulse Ring for HQ */}
              {city.type === "hq" && (
                <>
                  <div className="absolute inset-0 rounded-full bg-brand-indigo animate-ping opacity-20"></div>
                  <div className="absolute -inset-4 rounded-full border border-brand-indigo/30 animate-pulse"></div>
                </>
              )}

              {/* Core Dot */}
              <div
                className={`
                    w-3 h-3 rounded-full border-2 transition-colors duration-300
                    ${
                      city.type === "hq"
                        ? "bg-white border-brand-indigo shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                        : "bg-gray-100 border-gray-300 group-hover/node:border-brand-indigo group-hover/node:bg-white"
                    }
                `}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndiaNetworkMap;
