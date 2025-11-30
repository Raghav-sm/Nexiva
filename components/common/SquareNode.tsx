import React from "react";

const SquareNode = ({ className = "" }: { className?: string }) => (
  <div
    className={`absolute z-40 flex items-center justify-center ${className}`}
  >
    {/* Crosshairs */}
    <div className="w-8 h-px bg-gray-400 absolute"></div>
    <div className="h-8 w-px bg-gray-400 absolute"></div>
    {/* The Node Itself */}
    <div className="w-3 h-3 bg-brand-indigo shadow-sm relative z-10 border border-white/20"></div>
  </div>
);

export default SquareNode;
