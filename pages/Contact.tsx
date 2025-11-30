import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import Reveal from "../components/common/Reveal";
import SquareNode from "../components/common/SquareNode";
import { ContactStatus } from "../types";

const SERVICES = [
  "Cloud Infra",
  "Cybersecurity",
  "Software Dev",
  "Data Analytics",
  "Transformation",
  "Other Inquiry",
];

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative bg-white overflow-y-auto overflow-x-hidden flex items-center py-20 lg:py-0">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] [background-size:100%_3rem] opacity-60"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px)] [background-size:3rem_100%] opacity-60"></div>
      </div>

      <Container className="relative z-10 w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 h-full gap-12 lg:gap-0 items-center">
          {/* --- LEFT SIDE: INFO --- */}
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            <Reveal>
              {/* Changed text-center to text-left for mobile */}
              <div className="relative pl-0 lg:pl-12 text-left">
                {/* Structural Line (Spine) - Remains visible on Desktop */}
                <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-gray-300">
                  <SquareNode className="-top-4 -left-[5px]" />
                </div>

                <div className="mb-12 relative">
                  <span className="font-mono text-xs text-brand-indigo font-bold tracking-widest uppercase bg-indigo-50 px-2 py-1">
                    // Contact_Module
                  </span>
                  <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-6">
                    Start the <br />
                    <span className="text-brand-indigo relative inline-block">
                      Conversation.
                    </span>
                  </h1>
                  <p className="text-gray-500 mt-6 max-w-sm leading-relaxed">
                    Deploying solutions worldwide. Reach out to our engineering
                    team.
                  </p>
                </div>

                {/* Contact Links - Changed items-center to items-start for mobile */}
                <div className="space-y-8 flex flex-col items-start">
                  <ContactItem
                    icon={<MapPin size={20} />}
                    title="Headquarters"
                    detail="Bengaluru, Karnataka, IN"
                  />
                  <ContactItem
                    icon={<Phone size={20} />}
                    title="Phone"
                    detail="+91 959 161 1607"
                  />
                  <ContactItem
                    icon={<Mail size={20} />}
                    title="Email"
                    detail="hello@nexiva.tech"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* --- RIGHT SIDE: FORM --- */}
          <div className="lg:col-span-7 relative">
            <Reveal delay={0.2}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
};

// --- Sub Components ---

const ContactItem = ({ icon, title, detail }: any) => (
  <div className="group flex items-start gap-4 text-left">
    <div className="text-brand-indigo shrink-0 mt-1">{icon}</div>
    <div>
      <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
        {title}
      </h3>
      <p className="text-gray-500 text-sm">{detail}</p>
    </div>
  </div>
);

const ContactForm = () => {
  const [status, setStatus] = useState<ContactStatus>(ContactStatus.IDLE);
  const [activeService, setActiveService] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return alert("Please select a service.");
    setStatus(ContactStatus.SUBMITTING);
    setTimeout(() => {
      setStatus(ContactStatus.SUCCESS);
      setFormData({ name: "", email: "", message: "" });
      setActiveService("");
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="relative">
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200 relative z-10 shadow-xl overflow-hidden">
        {/* Clean horizontal divider only - Removed the vertical cut and center node */}
        <div className="absolute top-[88px] -left-[20px] -right-[20px] h-px bg-gray-200 z-0 hidden lg:block"></div>

        {/* Tech decorative corners to maintain the aesthetic without the clutter */}
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-brand-indigo/30"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brand-indigo/30"></div>

        {/* Form Content */}
        {status === ContactStatus.SUCCESS ? (
          <div className="p-12 text-center relative z-10 h-96 flex flex-col items-center justify-center">
            <CheckCircle className="text-green-500 mb-4" size={48} />
            <h3 className="text-xl font-bold">Inquiry Received</h3>
            <button
              onClick={() => setStatus(ContactStatus.IDLE)}
              className="mt-6 text-brand-indigo underline"
            >
              Send another
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 lg:p-10 relative z-10"
          >
            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative">
              <div className="group">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1 block">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/50 border-b border-gray-300 py-2 focus:border-brand-indigo outline-none transition-colors"
                  placeholder="Name"
                />
              </div>
              <div className="group">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1 block">
                  Work Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/50 border-b border-gray-300 py-2 focus:border-brand-indigo outline-none transition-colors"
                  placeholder="Email"
                />
              </div>
            </div>

            {/* Services */}
            <div className="mb-8 pt-4">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-3 block">
                Project Type <span className="text-brand-indigo">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {SERVICES.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setActiveService(service)}
                    className={`relative px-3 py-2 text-xs font-bold text-left border transition-all duration-300 ${
                      activeService === service
                        ? "bg-brand-indigo text-white border-brand-indigo"
                        : "bg-gray-50 text-gray-500 border-gray-200 hover:border-brand-indigo"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      {service}{" "}
                      {activeService === service && <ArrowUpRight size={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1 block">
                Brief
              </label>
              <textarea
                name="message"
                required
                rows={2}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo outline-none resize-none transition-colors"
                placeholder="Requirements..."
              />
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={status === ContactStatus.SUBMITTING}
                className="bg-brand-indigo text-white rounded-none px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
              >
                {status === ContactStatus.SUBMITTING
                  ? "Transmitting..."
                  : "Initialize"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
