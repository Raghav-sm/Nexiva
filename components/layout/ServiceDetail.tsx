// src/pages/ServiceDetail.tsx
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Check, ArrowRight, HelpCircle } from "lucide-react";
import Container from "../../components/common/Container";
import Reveal from "../../components/common/Reveal";
import { SERVICES } from "../../utils/constants";

// --- REUSABLE COMPONENT: SquareNode ---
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

// --- MOCK RICH DATA ---
const RICH_SERVICE_DATA: Record<string, any> = {
  "cloud-infrastructure": {
    overview:
      "Modern enterprises cannot afford downtime. Our Cloud Infrastructure service isn't just about moving servers; it's about re-architecting your digital foundation for resilience, speed, and autonomous scaling.",
    solutions: [
      {
        title: "Hybrid Architecture",
        desc: "Seamlessly blend on-premise security with public cloud scalability.",
      },
      {
        title: "Serverless Migration",
        desc: "Reduce costs by up to 40% by moving to event-driven architectures.",
      },
      {
        title: "Disaster Recovery",
        desc: "RTO/RPO targets of near-zero with multi-region active-active setups.",
      },
      {
        title: "Cost Optimization",
        desc: "Automated resource leveling to ensure you only pay for what you use.",
      },
    ],
    techStack: [
      "AWS (Advanced Partner)",
      "Azure Cloud",
      "Google Cloud Platform",
      "Kubernetes / K8s",
      "Terraform",
      "Docker Containers",
    ],
    process: [
      {
        step: "01",
        title: "Audit",
        desc: "We map your current infrastructure dependencies.",
      },
      {
        step: "02",
        title: "Architect",
        desc: "Design a cloud-native blueprint aligned with business goals.",
      },
      {
        step: "03",
        title: "Migrate",
        desc: "Zero-downtime transition using blue/green deployment strategies.",
      },
      {
        step: "04",
        title: "Optimize",
        desc: "Continuous monitoring and cost-refinement.",
      },
    ],
    benefits: [
      "99.99% Uptime Guarantee",
      "Global Content Delivery",
      "Automated Compliance",
      "Instant Scalability",
    ],
    faqs: [
      {
        q: "How long does a typical migration take?",
        a: "Depending on complexity, between 4 to 12 weeks.",
      },
      {
        q: "Do you support multi-cloud strategies?",
        a: "Yes, we specialize in AWS-Azure hybrid environments.",
      },
      {
        q: "What about security compliance?",
        a: "We integrate automated compliance checks (SOC2, HIPAA) directly into the CI/CD pipeline.",
      },
    ],
  },
  // Add other IDs here as needed...
};

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // 1. Find the basic info
  const basicInfo = SERVICES.find((s) => s.id === id);

  // 2. Find the rich info, or use a generic fallback
  const details =
    RICH_SERVICE_DATA[id || ""] || RICH_SERVICE_DATA["cloud-infrastructure"];

  useEffect(() => {
    if (!basicInfo) {
      navigate("/services");
    }
  }, [basicInfo, navigate]);

  if (!basicInfo) return null;

  return (
    <div className="pt-24 lg:pt-32 pb-16 md:pb-24 bg-white relative overflow-hidden min-h-screen">
      {/* --- GLOBAL BACKGROUND LAYERS --- */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:100%_4rem] opacity-40"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px)] [background-size:4rem_100%] opacity-40"></div>
      </div>

      <Container className="relative z-10">
        {/* --- HERO SECTION --- */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-20 md:mb-32 relative">
            {/* Left Content (Text) */}
            {/* Removed 'order' classes to allow natural DOM flow (Text first on mobile) */}
            <div className="relative">
              {/* --- BACKGROUND TYPOGRAPHY EFFECT --- */}
              {/* Adjusted size and position for mobile */}
              <div className="absolute -top-10 -left-6 md:-top-16 md:-left-16 select-none pointer-events-none opacity-[0.08] z-0">
                <span className="text-[60px] md:text-[100px] lg:text-[150px] font-black text-gray-900 leading-none tracking-tighter uppercase whitespace-nowrap">
                  {basicInfo.tags[0]}
                </span>
              </div>

              {/* Foreground Content Wrapper */}
              <div className="relative z-10 pt-4 md:pt-0">
                <div className="flex items-center gap-4 mb-4 md:mb-6 opacity-80">
                  <div className="w-8 md:w-12 h-px bg-brand-indigo"></div>
                  <span className="font-mono text-xs md:text-sm text-brand-indigo font-bold tracking-widest uppercase">
                    // Service Detail
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 md:mb-10 leading-none relative">
                  {basicInfo.title}
                  {/* Brand Underline */}
                  <div className="absolute -bottom-4 md:-bottom-6 left-0 w-24 lg:w-32 h-1.5 bg-brand-indigo"></div>
                </h1>

                <div className="flex gap-4 md:gap-6 relative">
                  {/* Architectural Vertical Line */}
                  <div className="flex flex-col items-center mt-2">
                    <div className="w-3 h-3 bg-brand-indigo flex-shrink-0 relative z-10"></div>
                    <div className="w-px h-full bg-gray-400 mt-[-1px] opacity-60"></div>
                  </div>
                  <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed pb-4 relative z-10">
                    {basicInfo.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content (Image) */}
            <div className="relative p-2 lg:p-4 mt-4 lg:mt-0">
              <div className="relative z-10">
                <SquareNode className="-top-3 -right-3" />
                <SquareNode className="-bottom-3 -left-3" />

                {/* Image Container */}
                <div className="relative border border-gray-300 p-1 bg-white shadow-2xl">
                  <img
                    src={basicInfo.imageUrl}
                    alt={basicInfo.title}
                    className="object-cover aspect-video lg:aspect-square w-full relative z-20 grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Inner Border */}
                  <div className="absolute inset-0 border border-white/20 z-20 pointer-events-none"></div>

                  {/* Floating Tag */}
                  <div className="absolute bottom-0 right-0 bg-brand-indigo text-white px-4 py-2 md:px-6 md:py-3 z-30">
                    <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest">
                      {basicInfo.tags[0]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* --- OVERVIEW & TECH STACK --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20 md:mb-32 border-t border-gray-200 pt-16">
          {/* Main Content (Overview) - Spans 7 cols */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-10 relative">
                {/* UNIFIED HEADING STYLE WITH UNDERLINE */}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative">
                  Overview
                  <div className="absolute -bottom-4 left-0 w-16 md:w-24 h-1.5 bg-brand-indigo"></div>
                </h2>
              </div>

              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10 md:mb-12">
                {details.overview}
              </p>

              {/* CLEANER OUTCOMES GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {details.benefits.map((benefit: string, index: number) => (
                  <div
                    key={index}
                    className="group flex items-center gap-4 p-5 border border-gray-200 bg-white hover:border-brand-indigo transition-all duration-300"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand-indigo/5 group-hover:bg-brand-indigo/10 flex items-center justify-center flex-shrink-0 transition-colors">
                      <Check size={14} className="text-brand-indigo" />
                    </div>
                    <span className="text-xs md:text-sm font-bold text-gray-800 uppercase tracking-wide">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Tech Stack - Spans 5 cols */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={0.2}>
              <div className="mb-10 relative">
                {/* UNIFIED HEADING STYLE WITH UNDERLINE */}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative">
                  Tech Stack
                  <div className="absolute -bottom-4 left-0 w-16 md:w-24 h-1.5 bg-brand-indigo"></div>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details.techStack.map((tech: string, i: number) => (
                  <div
                    key={i}
                    className="group flex items-center gap-3 p-4 bg-white border border-gray-200 hover:border-brand-indigo hover:shadow-lg transition-all duration-300 cursor-default"
                  >
                    <div className="w-1.5 h-1.5 bg-gray-300 group-hover:bg-brand-indigo transition-colors"></div>
                    <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-600 group-hover:text-brand-indigo transition-colors">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* --- SOLUTIONS GRID --- */}
        <div className="mb-20 md:mb-32 relative">
          <Reveal>
            <div className="mb-12 md:mb-16 relative">
              <span className="text-brand-indigo font-mono text-xs font-bold uppercase tracking-widest mb-2 block">
                // Capabilities
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 inline-block relative">
                Our Solutions
                {/* Architectural Underline */}
                <div className="absolute -bottom-4 left-0 w-16 md:w-24 h-1.5 bg-brand-indigo"></div>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {details.solutions.map((sol: any, idx: number) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="group relative p-8 md:p-10 border border-gray-200 bg-white hover:border-brand-indigo transition-all duration-300 overflow-hidden h-full hover:shadow-xl">
                  {/* Watermark Number */}
                  <span className="absolute -top-6 -right-6 text-8xl md:text-9xl font-black text-gray-100 group-hover:text-brand-indigo/5 transition-colors select-none z-0">
                    0{idx + 1}
                  </span>

                  <div className="relative z-10">
                    <div className="w-12 h-1 bg-brand-indigo mb-6 group-hover:w-24 transition-all duration-300"></div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 group-hover:text-brand-indigo transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-medium text-sm md:text-base">
                      {sol.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* --- IMPLEMENTATION PROCESS --- */}
        <div className="mb-20 md:mb-32">
          <Reveal>
            <div className="flex justify-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative text-center">
                Implementation Process
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 md:w-24 h-1.5 bg-brand-indigo"></div>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {details.process.map((step: any, idx: number) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="group relative pt-8 border-t-2 border-gray-200 hover:border-brand-indigo transition-colors duration-500 bg-white h-full">
                  {/* Background Watermark Number */}
                  <span className="absolute top-2 right-0 text-6xl md:text-7xl font-black text-gray-100 group-hover:text-brand-indigo/10 select-none transition-colors -z-10">
                    {step.step}
                  </span>

                  <div className="relative z-10 pr-4">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 group-hover:text-brand-indigo transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* --- FAQ & CTA --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start border-t border-gray-200 pt-16 md:pt-24">
          {/* FAQ - Spans 7 cols */}
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <HelpCircle className="text-brand-indigo" size={24} />
                Frequently Asked Questions
              </h3>
            </Reveal>

            <div className="divide-y divide-gray-100">
              {details.faqs.map((faq: any, i: number) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="py-6 group">
                    <h4 className="font-bold text-gray-900 mb-3 group-hover:text-brand-indigo transition-colors flex items-start gap-4">
                      <span className="font-mono text-xs text-brand-indigo pt-1 opacity-60">
                        0{i + 1}
                      </span>
                      <span className="text-base md:text-lg leading-snug">
                        {faq.q}
                      </span>
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed pl-8">
                      {faq.a}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* CTA Box - Spans 5 cols */}
          <div className="lg:col-span-5 relative h-full">
            <Reveal delay={0.2} className="h-full">
              <div className="group relative bg-white border border-gray-200 hover:border-brand-indigo transition-all duration-300 hover:shadow-2xl flex flex-col h-full overflow-hidden min-h-[350px] md:min-h-[400px]">
                {/* --- BACKGROUND TYPOGRAPHY EFFECT --- */}
                {/* Adjusted for white background (subtle gray) */}
                <div className="absolute -right-6 -bottom-6 select-none pointer-events-none z-0">
                  <span className="text-[60px] md:text-[80px] font-black text-gray-100 group-hover:text-brand-indigo/5 transition-colors duration-500 leading-none tracking-tighter">
                    NEXIVA
                  </span>
                </div>

                {/* Card Header & Content */}
                <div className="p-8 md:p-10 relative z-10 flex-grow flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-6 text-brand-indigo">
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Ready to Start?
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight group-hover:text-brand-indigo transition-colors">
                    Let's architect your <br />
                    <span className="text-brand-indigo">
                      {basicInfo.title}
                    </span>{" "}
                    solution.
                  </h3>

                  <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
                    Schedule a consultation with our engineering team to discuss
                    your specific requirements.
                  </p>
                </div>

                {/* Card Footer: Action */}
                <div className="p-8 md:p-10 pt-0 mt-auto relative z-10">
                  <div className="w-full h-px bg-gray-100 mb-8 group-hover:bg-brand-indigo/30 transition-colors"></div>

                  <button
                    onClick={() => navigate("/contact")}
                    className="w-full flex items-center justify-between group/btn"
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-900 group-hover/btn:text-brand-indigo transition-colors">
                      Initialize Project
                    </span>
                    {/* Icon Box: Light gray default, Indigo on hover */}
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-50 group-hover:bg-brand-indigo text-gray-900 group-hover:text-white flex items-center justify-center transition-all duration-300 rounded-sm">
                      <ArrowRight size={18} />
                    </div>
                  </button>
                </div>

                {/* Hover Decoration (Corner) */}
                <div className="absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-brand-indigo/10 to-transparent rounded-bl-full transform translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 ease-out z-10"></div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ServiceDetail;
