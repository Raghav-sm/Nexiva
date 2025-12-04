import React from "react";
import { ArrowRight, Server } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import Reveal from "../components/common/Reveal";
import SquareNode from "../components/common/SquareNode";
import { SERVICES, METRICS, TESTIMONIALS } from "../utils/constants";

const Home: React.FC = () => {
  return (
    <div className="bg-white relative overflow-hidden">
      {/* --- GLOBAL BACKGROUND & STRUCTURE LAYERS --- */}
      {/* 1. Global Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_4rem] opacity-30"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:4rem_100%] opacity-30"></div>
      </div>

      {/* 2. Global Structural Lines */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gray-200 opacity-40"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-gray-200 opacity-40"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gray-200 opacity-40"></div>
      </div>

      {/* Hero Section */}
      {/* FIX 1: Removed min-h-screen/items-center on mobile to remove the huge gap. 
          Used pt-32 to position it nicely below navbar on mobile. */}
      <section className="relative pt-32 pb-20 lg:pt-20 lg:min-h-screen lg:flex lg:items-center">
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                  <div className="w-8 lg:w-12 h-px bg-brand-indigo"></div>
                  <span className="font-mono text-xs lg:text-sm text-brand-indigo font-bold tracking-widest uppercase">
                    // Next Gen IT Solutions
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-6 lg:mb-8">
                  Innovating <br />
                  <span className="relative inline-block text-gray-900">
                    What Comes Next.
                    {/* Violet Underline */}
                    <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-brand-indigo"></div>
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="flex gap-6 mb-8 lg:mb-10 relative">
                  <div className="flex flex-col items-center mt-2">
                    <div className="w-3 h-3 bg-brand-indigo flex-shrink-0 relative z-10"></div>
                    <div className="w-px h-full bg-gray-400 mt-[-1px] opacity-60"></div>
                  </div>
                  <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl pb-4 relative z-10">
                    Nexiva partners with global enterprises to modernize
                    infrastructure, enhance security, and drive digital
                    acceleration through cutting-edge technology.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-start gap-0 pl-9">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto rounded-none font-bold tracking-widest uppercase px-8 border-r border-white/20 bg-brand-indigo text-white hover:bg-brand-indigo/90"
                    onClick={() => (window.location.hash = "#/services")}
                  >
                    Explore Services
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto rounded-none font-bold tracking-widest uppercase px-8 border-l-0 bg-white hover:bg-gray-50 text-gray-900 border-gray-300 mt-4 sm:mt-0"
                    onClick={() => (window.location.hash = "#/contact")}
                  >
                    Contact Us
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Right Visual (Hidden on Mobile) */}
            <div className="lg:col-span-5 relative hidden lg:block h-[600px]">
              <Reveal direction="left" delay={0.4} className="h-full w-full">
                <div className="relative w-full h-full p-6">
                  {/* Asymmetric Grid */}
                  <div className="relative h-full w-full grid grid-cols-6 grid-rows-6 gap-2">
                    {/* Large Main Image (Top Right) */}
                    <div className="col-span-4 row-span-4 col-start-3 row-start-1 relative group z-10">
                      <SquareNode className="-top-3 -right-3" />
                      <div className="absolute -top-3 -left-3 w-full h-full border border-gray-300 z-0"></div>

                      <div className="relative h-full w-full overflow-hidden bg-gray-100 border border-gray-200">
                        <div className="absolute top-0 left-8 w-px h-full bg-gray-400 opacity-50 z-20"></div>
                        <img
                          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop"
                          alt="Tech"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute top-0 right-0 bg-brand-indigo text-white text-[10px] font-mono px-2 py-1 z-20">
                          IMG_01
                        </div>
                      </div>
                    </div>

                    {/* Smaller Image (Bottom Left) */}
                    <div className="col-span-3 row-span-3 col-start-1 row-start-3 relative group z-20 mt-8">
                      <SquareNode className="-top-3 -right-3" />
                      <div className="absolute -top-3 -left-3 w-full h-full border border-gray-300 z-0"></div>

                      <div className="relative h-full w-full overflow-hidden bg-gray-100 border border-gray-200">
                        <div className="absolute top-0 right-8 w-px h-full bg-gray-400 opacity-50 z-20"></div>
                        <img
                          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
                          alt="Data"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                      </div>
                    </div>

                    {/* Dark Data Box (Bottom Right) */}
                    <div className="col-span-3 row-span-2 col-start-4 row-start-5 bg-gray-900 flex flex-col justify-center px-6 relative overflow-hidden group border-l-4 border-brand-indigo shadow-xl z-30">
                      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:10px_10px]"></div>
                      <div className="text-3xl font-bold text-white mb-1 relative z-10">
                        99.9%
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 relative z-10">
                        Uptime Guaranteed
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Metrics Section */}
      <section className="bg-white relative z-10">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
            {METRICS.map((metric, index) => (
              <Reveal
                key={index}
                delay={index * 0.1}
                className="bg-white text-center py-12 lg:py-16 px-4 hover:bg-gray-50 transition-colors duration-300 group"
              >
                <div className="text-3xl lg:text-5xl font-bold text-gray-900 mb-2 tracking-tight group-hover:text-brand-indigo transition-colors">
                  {metric.value}
                </div>
                <div className="text-[10px] lg:text-xs font-mono uppercase tracking-widest text-gray-500">
                  {metric.label}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Services Preview */}
      <section className="pt-24 lg:pt-32 pb-16 bg-transparent relative z-10">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 lg:mb-20 gap-6">
            <Reveal className="w-full md:w-auto">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-brand-indigo"></div>
                <span className="font-mono text-xs text-brand-indigo font-bold tracking-widest uppercase">
                  Expertise
                </span>
              </div>

              {/* FIX 2: Visible Line and Square on Mobile */}
              <div className="flex items-center w-full">
                <div className="relative shrink-0">
                  <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 relative z-10 whitespace-nowrap">
                    Tech Capabilities
                  </h2>
                  <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-brand-indigo"></div>
                </div>

                {/* Connector Node - Visible on Mobile now */}
                <div className="w-2 h-2 lg:w-3 lg:h-3 bg-brand-indigo mx-4 lg:mx-6 flex-shrink-0 relative z-10"></div>

                {/* Connector Line - Visible and stretches on Mobile */}
                <div className="h-px bg-gray-300 flex-grow lg:w-32 relative z-10"></div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-gray-600 max-w-md text-lg border-l-2 border-gray-200 pl-4 mt-6 md:mt-0">
                Comprehensive technology solutions designed to scale with your
                business ambition.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, index) => {
              const isMiddle = index === 1;
              const isLast = index === 2;

              return (
                <div
                  key={service.id}
                  className={`relative ${isMiddle ? "md:mt-16" : ""} ${
                    isLast ? "md:mt-0" : ""
                  }`}
                >
                  <Reveal delay={index * 0.1}>
                    <div className="group relative h-[450px] bg-gray-900 overflow-hidden cursor-pointer border border-gray-200 hover:border-brand-indigo/50 transition-colors">
                      {/* Corner Accents */}
                      <div className="absolute top-0 left-0 z-20">
                        <div className="absolute top-0 left-0 w-16 h-[2px] bg-brand-indigo"></div>
                        <div className="absolute top-0 left-0 w-[2px] h-16 bg-brand-indigo"></div>
                        <div className="absolute top-0 left-0 w-2 h-2 bg-brand-indigo"></div>
                      </div>

                      <div className="absolute bottom-0 right-0 z-20">
                        <div className="absolute bottom-0 right-0 w-16 h-[2px] bg-brand-indigo"></div>
                        <div className="absolute bottom-0 right-0 w-[2px] h-16 bg-brand-indigo"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 bg-brand-indigo"></div>
                      </div>

                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-40 lg:opacity-60 lg:group-hover:opacity-30"
                      />

                      <div className="absolute inset-0 p-8 flex flex-col justify-between relative z-10">
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-xs text-white/50 border border-white/20 px-2 py-1">
                            0{index + 1}
                          </span>
                          <service.icon className="text-brand-indigo w-8 h-8" />
                        </div>

                        {/* Logic: Visible by default on mobile, Hidden until hover on Desktop */}
                        <div className="transform translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-2xl font-bold text-white mb-4">
                            {service.title}
                          </h3>
                          <p className="text-gray-300 text-sm leading-relaxed mb-6 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 lg:delay-100">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-2 text-brand-indigo font-bold text-xs uppercase tracking-widest opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 lg:delay-200">
                            <span>View Specs</span>
                            <ArrowRight size={14} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>

          {/* View All Button */}
          <div className="mt-12 flex justify-center">
            <div className="relative group z-10 w-full md:w-auto">
              <div className="hidden lg:block absolute top-1/2 right-full w-24 h-px bg-gray-300 group-hover:w-32 transition-all duration-500"></div>
              <div className="hidden lg:block absolute top-1/2 left-full w-24 h-px bg-gray-300 group-hover:w-32 transition-all duration-500"></div>
              <div className="absolute bottom-full left-1/2 w-px h-8 lg:h-12 bg-gray-300 group-hover:h-16 transition-all duration-500"></div>
              <div className="absolute top-full left-1/2 w-px h-8 lg:h-12 bg-gray-300 group-hover:h-16 transition-all duration-500"></div>

              <Button
                variant="outline"
                className="w-full md:w-auto rounded-none font-bold uppercase tracking-widest px-10 py-4 border-gray-900 text-gray-900 bg-white hover:bg-brand-indigo hover:text-white hover:border-brand-indigo transition-all relative z-10"
                onClick={() => (window.location.hash = "#/services")}
              >
                View All Capabilities
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust/Testimonials */}
      <section className="pt-24 pb-20 bg-transparent border-t border-gray-200 relative overflow-hidden z-10">
        <Container>
          <div className="mb-20">
            <Reveal>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-brand-indigo"></div>
                <span className="font-mono text-xs text-brand-indigo font-bold tracking-widest uppercase">
                  Trust
                </span>
              </div>

              <div className="flex items-center mb-12">
                <div className="relative">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 relative z-10 whitespace-nowrap">
                    Industry Leaders
                  </h2>
                  <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-brand-indigo"></div>
                </div>
                <div className="w-3 h-3 bg-brand-indigo mx-6 flex-shrink-0 relative z-10"></div>
                <div className="h-px bg-gray-300 w-full flex-grow relative z-10"></div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <div key={t.id} className={`md:mt-[${index * 3}rem]`}>
                <Reveal delay={index * 0.1}>
                  <div
                    className="bg-white p-8 border border-gray-200 shadow-sm hover:border-brand-indigo transition-colors group relative h-full"
                    style={{
                      marginTop: index !== 0 ? `${index * 2}rem` : "0px",
                    }}
                  >
                    <div className="absolute top-0 left-0 w-px h-8 bg-gray-300 group-hover:bg-brand-indigo transition-colors"></div>
                    <div className="absolute top-0 left-0 w-8 h-px bg-gray-300 group-hover:bg-brand-indigo transition-colors"></div>
                    <div className="absolute bottom-0 right-0 w-px h-8 bg-gray-300 group-hover:bg-brand-indigo transition-colors"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-px bg-gray-300 group-hover:bg-brand-indigo transition-colors"></div>

                    <div className="flex items-center gap-4 mb-8">
                      <div className="relative">
                        <img
                          src={t.image}
                          alt={t.author}
                          className="w-12 h-12 object-cover grayscale group-hover:grayscale-0 transition-all"
                        />
                        <div className="absolute inset-0 border border-gray-200"></div>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm uppercase tracking-wide">
                          {t.author}
                        </div>
                        <div className="text-xs font-mono text-gray-500 mt-1">
                          {t.company}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed italic border-l-2 border-brand-indigo pl-4">
                      "{t.quote}"
                    </p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-transparent border-t border-gray-200 relative z-10">
        <Container>
          <Reveal>
            <div className="bg-white border-2 border-gray-100 p-8 lg:p-20 relative overflow-hidden shadow-sm hover:border-brand-indigo/30 transition-colors">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] [background-size:2rem_2rem] opacity-50 pointer-events-none"></div>

              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-4 text-brand-indigo">
                    <Server size={16} />
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">
                      System Ready
                    </span>
                  </div>

                  <div className="flex items-center mb-6">
                    <div className="relative">
                      <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-gray-900 relative z-10">
                        Ready to Modernize?
                      </h2>
                      <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-brand-indigo"></div>
                    </div>
                    <div className="hidden lg:block w-3 h-3 bg-brand-indigo mx-6 flex-shrink-0 relative z-10"></div>
                    <div className="hidden lg:block h-px bg-gray-300 w-24 relative z-10"></div>
                  </div>

                  <p className="text-lg text-gray-600 leading-relaxed">
                    Let's discuss how Nexiva can accelerate your digital
                    transformation journey today.
                  </p>
                </div>
                <div className="flex-shrink-0 w-full lg:w-auto">
                  <Button
                    size="lg"
                    className="w-full lg:w-auto bg-brand-indigo text-white hover:bg-gray-900 border-none rounded-none px-12 py-5 font-bold tracking-widest uppercase transition-all shadow-lg"
                    onClick={() => (window.location.hash = "#/contact")}
                  >
                    Start Project
                  </Button>
                </div>
              </div>

              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gray-900"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gray-900"></div>
              <SquareNode className="-top-3 -right-3" />
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
};

export default Home;
