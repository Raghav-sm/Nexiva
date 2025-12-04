import React from "react";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";
import SquareNode from "../components/common/SquareNode"; // Import the shared component
import { TEAM, HISTORY } from "../utils/constants";
import { Target, Heart, Award, ArrowRight } from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="pt-24 lg:pt-32 pb-24 overflow-hidden relative bg-white">
      {/* --- GLOBAL BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_4rem] opacity-40"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:4rem_100%] opacity-40"></div>
      </div>

      {/* --- HERO SECTION --- */}
      <Container className="mb-24 relative z-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-6 opacity-80">
                <div className="w-12 h-px bg-brand-indigo"></div>
                <span className="font-mono text-sm text-brand-indigo font-bold tracking-widest uppercase">
                  // Est. 2008
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-10 leading-none relative">
                We Build <br />
                <span className="text-brand-indigo">Digital Trust</span>
                <span>.</span>
                <div className="absolute -bottom-6 left-0 w-24 lg:w-32 h-1.5 bg-black"></div>
              </h1>

              <div className="flex gap-6 relative">
                <div className="flex flex-col items-center mt-2">
                  <div className="w-3 h-3 bg-brand-indigo flex-shrink-0 relative z-10"></div>
                  <div className="w-px h-full bg-gray-400 mt-[-1px] opacity-60"></div>
                </div>
                <p className="text-lg lg:text-xl text-gray-600 leading-relaxed pb-4 relative z-10">
                  Founded in 2008, Nexiva IT Solutions has grown from a boutique
                  cloud consultancy into a global technology partner for Fortune
                  500 enterprises.
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative p-2 lg:p-4 order-1 lg:order-2 mb-8 lg:mb-0">
              <div className="relative z-10">
                <SquareNode className="-top-3 -right-3" />

                {/* Image Container */}
                <div className="relative border border-gray-300 p-1">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                    alt="Office Culture"
                    className="shadow-2xl object-cover aspect-square w-full relative z-20 grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 border border-white/20 z-20 pointer-events-none"></div>
                </div>

                {/* Decorative Lines - Hidden on Mobile to reduce clutter */}
                <div className="absolute top-1/4 -left-12 w-24 h-px bg-gray-300 z-0 hidden lg:block"></div>
                <div className="absolute -bottom-8 right-1/3 w-px h-24 bg-gray-300 z-0 hidden lg:block"></div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* --- HISTORY TIMELINE --- */}
      <section className="pt-16 pb-0 overflow-hidden relative">
        <Container className="relative z-10">
          <Reveal>
            <div className="text-center mb-16 relative z-10">
              <h2 className="text-3xl font-bold text-gray-900 relative inline-block">
                Our Evolution
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-brand-indigo"></div>
              </h2>
            </div>
          </Reveal>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Line (Desktop) / Left Line (Mobile) */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gray-300 lg:transform lg:-translate-x-1/2"></div>

            {HISTORY.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <Reveal
                  key={item.year}
                  delay={index * 0.1}
                  className="relative mb-16 lg:mb-32 last:mb-0"
                >
                  <div
                    className={`flex flex-col lg:flex-row items-start lg:items-center justify-between w-full ${
                      isEven ? "lg:flex-row-reverse" : ""
                    } relative z-10 pl-12 lg:pl-0`}
                  >
                    {/* Content Block */}
                    <div className="w-full lg:w-5/12 relative group">
                      <div
                        className={`relative z-10 text-left ${
                          !isEven ? "lg:text-left" : "lg:text-right"
                        }`}
                      >
                        <span
                          className={`text-6xl lg:text-8xl font-black text-gray-200/80 absolute -top-10 lg:-top-16 -z-10 select-none 
                                    left-0 ${
                                      !isEven
                                        ? "lg:left-0"
                                        : "lg:right-0 lg:left-auto"
                                    }`}
                        >
                          {item.year}
                        </span>

                        <div className="pt-4 lg:pt-6 relative">
                          <h3 className="text-2xl font-bold text-brand-indigo mb-3 relative inline-block">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-md leading-relaxed font-medium">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* The Dot on the Line */}
                    <div className="absolute left-4 lg:left-1/2 top-0 lg:top-1/2 transform -translate-x-1/2 lg:-translate-y-1/2 z-20 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-white border-4 border-brand-indigo relative z-10 shadow-md"></div>
                    </div>

                    {/* Spacer for the other side */}
                    <div className="hidden lg:block w-5/12"></div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* --- CORE PRINCIPLES (Reused Grid Logic) --- */}
      <div className="pt-24 pb-32 relative z-10">
        <Container>
          {/* Section Header omitted for brevity, use same responsive classes as above */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-16">
            {/* Principle Cards - Standard Grid System works well here, 
                 just ensure padding is comfortable on mobile */}
            <PrincipleCard
              number="01"
              icon={<Target size={40} strokeWidth={1.5} />}
              title="Precision"
              desc="Data-driven insights ensuring 99.99% reliability."
            />
            <PrincipleCard
              number="02"
              icon={<Heart size={40} strokeWidth={1.5} />}
              title="Partnership"
              desc="Your KPIs become our KPIs."
            />
            <PrincipleCard
              number="03"
              icon={<Award size={40} strokeWidth={1.5} />}
              title="Excellence"
              desc="Continuous upskilling for modern stacks."
            />
          </div>
        </Container>
      </div>

      {/* --- TEAM SECTION --- */}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {TEAM.map((member, i) => (
            <TeamCard key={i} member={member} index={i} />
          ))}
        </div>
      </Container>
    </div>
  );
};

// --- Sub Components to keep file clean ---

const PrincipleCard = ({ number, icon, title, desc }: any) => (
  <Reveal>
    <div className="group relative pt-8 border-t-2 border-gray-200 hover:border-brand-indigo transition-colors duration-500 bg-white/50 backdrop-blur-sm">
      <span className="absolute -top-4 right-0 text-8xl lg:text-[180px] leading-none font-black text-brand-indigo/5 select-none -z-10">
        {number}
      </span>
      <div className="relative z-10">
        <div className="text-brand-indigo mb-6">{icon}</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed mb-6 font-medium">{desc}</p>
      </div>
    </div>
  </Reveal>
);

const TeamCard = ({ member, index }: any) => (
  <Reveal delay={index * 0.1}>
    <div className="group cursor-pointer relative z-10">
      <div className="relative mb-4">
        <SquareNode className="-top-3 -right-3" />
        <div className="relative overflow-hidden bg-gray-200 aspect-square border border-gray-200 z-10">
          <img
            src={member.image}
            alt={member.name}
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
      <p className="text-gray-500 text-sm uppercase tracking-wide mt-1">
        {member.role}
      </p>
    </div>
  </Reveal>
);

export default About;
