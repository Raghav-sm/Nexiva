import React, { useState } from "react";
import {
  X,
  Upload,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Briefcase,
} from "lucide-react";
import Button from "../common/Button";

// Exporting the interface so it can be used in the parent page
export interface Job {
  id: string;
  title: string;
  type: string;
  location: string;
  postedAt: string;
  isNew: boolean;
  description: string;
  requirements: string[];
}

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  job,
}) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !job) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2); // Show success
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Decorative Header Line */}
        <div className="h-1 w-full bg-brand-indigo"></div>

        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold text-brand-indigo uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded-sm">
                Application Protocol
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
            <div className="flex gap-3 text-xs text-gray-500 mt-1 font-medium">
              <span className="flex items-center gap-1">
                <MapPin size={10} /> {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase size={10} /> {job.id.toUpperCase()}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 transition-colors rounded-full"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo outline-none transition-all"
                    placeholder="Raghav"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo outline-none transition-all"
                    placeholder="notraghavok@gmail.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo outline-none transition-all"
                    placeholder="+91 95916 11607"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    LinkedIn / Portfolio
                  </label>
                  <input
                    type="url"
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo outline-none transition-all"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                  Resume / CV <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 bg-indigo-50 text-brand-indigo rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Upload size={18} />
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PDF, DOCX up to 10MB
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                  Cover Letter
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 p-3 text-sm focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo outline-none transition-all resize-none"
                  placeholder="Tell us why you're a great fit..."
                ></textarea>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors uppercase tracking-wide"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-indigo text-white px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      Processing <span className="animate-pulse">...</span>
                    </>
                  ) : (
                    <>
                      Submit Application <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="py-12 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Application Received
              </h3>
              <p className="text-gray-600 max-w-md mb-8">
                Thank you for applying to Nexiva. Our hiring team will review
                your profile and initiate the next sequence if your skills match
                our requirements.
              </p>
              <Button
                onClick={onClose}
                className="bg-gray-900 text-white border-none rounded-none px-8 py-3 font-bold uppercase tracking-widest text-xs"
              >
                Return to Careers
              </Button>
            </div>
          )}
        </div>

        {/* Tech Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-indigo"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-brand-indigo"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-brand-indigo"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-indigo"></div>
      </div>
    </div>
  );
};

export default ApplicationModal;
