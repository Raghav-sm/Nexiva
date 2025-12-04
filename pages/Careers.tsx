import React, { useState, useEffect, useMemo } from "react";
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Zap,
  Coffee,
  Globe,
  Search,
  X,
  SlidersHorizontal,
  Cpu, // Added for the Innovation section
} from "lucide-react";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import SquareNode from "../components/common/SquareNode";
import { JOB_OPENINGS } from "../utils/constants";
import ApplicationModal, { Job } from "../components/careers/ApplicationModal";
import CareersSection from "@/components/common/CareersSection";

const Careers: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Animation State for "Im"possible
  const [showIm, setShowIm] = useState(true);

  // Filter States
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Animation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setShowIm((prev) => !prev);
    }, 4000); // Cycles every 4 seconds
    return () => clearInterval(interval);
  }, []);

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  // --- DERIVE UNIQUE FILTERS ---
  const locations = [
    "All",
    ...Array.from(new Set(JOB_OPENINGS.map((j) => j.location))),
  ];
  const types = [
    "All",
    ...Array.from(new Set(JOB_OPENINGS.map((j) => j.type))),
  ];

  // --- FILTER LOGIC ---
  const filteredJobs = useMemo(() => {
    return JOB_OPENINGS.filter((job) => {
      const matchesLocation =
        locationFilter === "All" || job.location === locationFilter;
      const matchesType = typeFilter === "All" || job.type === typeFilter;
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesLocation && matchesType && matchesSearch;
    });
  }, [locationFilter, typeFilter, searchQuery]);

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 bg-white relative overflow-hidden min-h-screen">
      {/* --- GLOBAL BACKGROUND LAYERS --- */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_4rem] opacity-40"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:4rem_100%] opacity-40"></div>
      </div>

      <Container className="relative z-10">
        {/* --- HERO SECTION --- */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto mb-20 md:mb-32">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-6 md:mb-8 opacity-80">
              <div className="w-8 md:w-12 h-px bg-brand-indigo"></div>
              <span className="font-mono text-xs md:text-sm text-brand-indigo font-bold tracking-widest uppercase">
                // Join The Team
              </span>
              <div className="w-8 md:w-12 h-px bg-brand-indigo"></div>
            </div>

            <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold text-gray-900 tracking-tight leading-none mb-6 md:mb-8 flex flex-col md:block items-center justify-center">
              <span>Build the </span>
              <span className="inline-flex items-center text-brand-indigo ml-0 md:ml-3">
                <span
                  className={`relative overflow-hidden transition-all duration-1000 ease-in-out whitespace-nowrap ${
                    showIm ? "max-w-[1.2em] opacity-100" : "max-w-0 opacity-0"
                  }`}
                >
                  Im
                </span>
                <span>possible</span>
                <span className="text-black">.</span>
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto mt-4 md:mt-6 px-4 md:px-0">
              We are looking for visionaries, engineers, and problem solvers to
              help us architect the next generation of digital infrastructure.
            </p>
          </Reveal>
        </div>

        {/* --- WHY NEXIVA (Transparent/Glass Layout) --- */}
        <CareersSection/>

        {/* --- JOB OPENINGS SECTION --- */}
        <div id="openings" className="relative scroll-mt-24 md:scroll-mt-32">
          {/* Section Header */}
          <Reveal>
            <div className="mb-8 md:mb-10 border-b border-gray-200 pb-6 md:pb-8 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2 text-brand-indigo">
                  <Briefcase size={18} />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Current Openings
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Find Your Role
                </h2>
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-96 group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search
                    size={18}
                    className="text-gray-400 group-focus-within:text-brand-indigo transition-colors"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Search by role or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-200 rounded-none text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo focus:bg-white transition-all"
                />
              </div>
            </div>
          </Reveal>

          {/* Filters Bar */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6 mb-8 md:mb-12">
              <div className="flex flex-col md:flex-row md:flex-wrap items-start md:items-center gap-4 md:gap-8">
                {/* Label */}
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-500 tracking-wider py-0 md:py-2">
                  <SlidersHorizontal size={14} />
                  <span>Filter By:</span>
                </div>

                {/* Filter Groups Container */}
                <div className="flex flex-wrap gap-4 items-center w-full md:w-auto">
                  {/* Type Filter Group */}
                  <div className="flex flex-wrap gap-2">
                    {types.map((type) => (
                      <button
                        key={type}
                        onClick={() => setTypeFilter(type)}
                        className={`px-4 md:px-5 py-2 text-[10px] md:text-xs font-bold uppercase tracking-wide border transition-all rounded-none relative overflow-hidden ${
                          typeFilter === type
                            ? "bg-brand-indigo text-white border-brand-indigo shadow-[3px_3px_0px_0px_rgba(79,70,229,0.2)] transform -translate-y-0.5"
                            : "bg-white text-gray-600 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <div className="w-px h-8 bg-gray-200 hidden md:block"></div>

                  {/* Location Filter Group */}
                  <div className="flex flex-wrap gap-2">
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => setLocationFilter(loc)}
                        className={`px-4 md:px-5 py-2 text-[10px] md:text-xs font-bold uppercase tracking-wide border transition-all rounded-none relative overflow-hidden ${
                          locationFilter === loc
                            ? "bg-brand-indigo text-white border-brand-indigo shadow-[3px_3px_0px_0px_rgba(79,70,229,0.2)] transform -translate-y-0.5"
                            : "bg-white text-gray-600 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(typeFilter !== "All" ||
                  locationFilter !== "All" ||
                  searchQuery !== "") && (
                  <button
                    onClick={() => {
                      setTypeFilter("All");
                      setLocationFilter("All");
                      setSearchQuery("");
                    }}
                    className="md:ml-auto text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-wider flex items-center gap-1 border-b border-transparent hover:border-red-200 pb-0.5 transition-colors mt-2 md:mt-0"
                  >
                    <X size={12} /> Clear Selection
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Job Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <Reveal key={job.id} delay={index * 0.1}>
                  <div className="group relative bg-white border border-gray-200 hover:border-brand-indigo transition-all duration-300 hover:shadow-xl flex flex-col h-full overflow-hidden">
                    {/* --- BACKGROUND TYPOGRAPHY EFFECT --- */}
                    <div className="absolute -right-6 -bottom-6 select-none pointer-events-none opacity-[0.02] z-0 group-hover:opacity-[0.4] transition-opacity duration-500">
                      <span className="text-[60px] md:text-[120px] font-black text-brand-indigo leading-none tracking-tighter">
                        NEXIVA
                      </span>
                    </div>

                    {/* Card Header */}
                    <div className="p-6 md:p-8 pb-4 relative z-10 flex-grow">
                      <div className="flex justify-between items-start mb-4 md:mb-6">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
                            {job.id.toUpperCase()}
                          </span>
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-brand-indigo transition-colors leading-tight">
                            {job.title}
                          </h3>
                        </div>
                        {job.isNew && (
                          <span className="flex items-center gap-1 bg-brand-indigo/10 text-brand-indigo text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide border border-brand-indigo/20 whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse"></span>
                            New
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 md:gap-4 mb-4 md:mb-6">
                        <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold text-gray-500 bg-gray-50 px-2 md:px-3 py-1.5 border border-gray-100 rounded-sm bg-white/80 backdrop-blur-sm">
                          <Briefcase size={12} className="text-brand-indigo" />{" "}
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold text-gray-500 bg-gray-50 px-2 md:px-3 py-1.5 border border-gray-100 rounded-sm bg-white/80 backdrop-blur-sm">
                          <MapPin size={12} className="text-brand-indigo" />{" "}
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold text-gray-500 bg-gray-50 px-2 md:px-3 py-1.5 border border-gray-100 rounded-sm bg-white/80 backdrop-blur-sm">
                          <Clock size={12} className="text-brand-indigo" />{" "}
                          {job.postedAt}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed mb-4 md:mb-6 relative z-10">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2 relative z-10">
                        {job.requirements.slice(0, 3).map((req, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium text-gray-500 bg-white border border-gray-200 px-2 py-1 rounded-sm"
                          >
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="p-6 pt-0 mt-auto relative z-10">
                      <div className="w-full h-px bg-gray-100 mb-4 md:mb-6 group-hover:bg-brand-indigo/20 transition-colors"></div>
                      <button
                        onClick={() => handleApply(job as Job)}
                        className="w-full flex items-center justify-between group/btn"
                      >
                        <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-900 group-hover/btn:text-brand-indigo transition-colors">
                          Initialize Application
                        </span>
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 group-hover:bg-brand-indigo text-gray-900 group-hover:text-white flex items-center justify-center transition-all duration-300 rounded-sm">
                          <ArrowRight size={14} className="md:w-4 md:h-4" />
                        </div>
                      </button>
                    </div>

                    {/* Hover Decoration */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-brand-indigo/5 to-transparent rounded-bl-full transform translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 ease-out z-10"></div>
                  </div>
                </Reveal>
              ))
            ) : (
              <div className="col-span-full py-16 text-center border-2 border-dashed border-gray-200 bg-gray-50/50 rounded-sm">
                <div className="w-16 h-16 bg-white border border-gray-200 flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Search className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  No positions found
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  We couldn't find any roles matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setTypeFilter("All");
                    setLocationFilter("All");
                    setSearchQuery("");
                  }}
                  className="text-xs font-bold uppercase tracking-widest text-brand-indigo border-b border-brand-indigo pb-1 hover:text-indigo-700 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Modal */}
      {isModalOpen && (
        <ApplicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          job={selectedJob}
        />
      )}
    </div>
  );
};

export default Careers;
