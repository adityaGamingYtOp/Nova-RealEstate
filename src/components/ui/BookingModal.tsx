"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, User, Mail, Phone, CheckCircle2 } from "lucide-react";
import { Property } from "@/data/properties";
import { Button } from "@/components/ui/Button";

interface BookingModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ property, isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen || !property) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) {
      setErrorMessage("Please fill in your name, email, and preferred date.");
      return;
    }

    setErrorMessage("");
    setIsLoading(true);

    // Simulate honest demo booking confirmation
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ name: "", email: "", phone: "", date: "", notes: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl border border-[#ded9cf] shadow-2xl max-w-lg w-full overflow-hidden relative"
        role="dialog"
        aria-labelledby="booking-modal-title"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 sm:p-7 border-b border-[#eeece6] flex items-center justify-between bg-[#fbfbf9]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#9a7b56] block">
              Private Concierge Tour
            </span>
            <h2 id="booking-modal-title" className="font-serif text-2xl text-[#121316] font-medium">
              Schedule Site Viewing
            </h2>
          </div>
          <button
            onClick={handleReset}
            className="w-8 h-8 rounded-full border border-[#ded9cf] flex items-center justify-center text-[#64676f] hover:text-[#121316] hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#f7f3ec] text-[#9a7b56] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-[#121316]">
                Viewing Request Recorded (Portfolio Demo)
              </h3>
              <p className="text-sm text-[#64676f] max-w-sm mx-auto leading-relaxed">
                Thank you, <strong className="text-[#121316]">{formData.name}</strong>. Your private tour request for <strong className="text-[#121316]">{property.title}</strong> on <strong className="text-[#121316]">{formData.date}</strong> has been logged in this portfolio demonstration.
              </p>
              <div className="p-3 rounded-xl bg-[#f7f3ec] border border-[#ded9cf] text-[11px] font-mono text-[#7a5f3d] max-w-sm mx-auto">
                Note: No live email was dispatched. This is an interactive architectural portfolio demo by NovaCreatives.
              </div>
              <div className="pt-2">
                <Button
                  variant="primary"
                  onClick={handleReset}
                  className="bg-[#121316] text-white"
                >
                  Return to Residences
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Property Callout */}
              <div className="p-3.5 rounded-xl bg-[#f4f3ef] border border-[#eeece6] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[#9497a0] block text-[10px] uppercase font-mono">Property</span>
                  <strong className="text-[#121316] font-serif text-sm">{property.title}</strong>
                  <span className="text-[#64676f] block">{property.location}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#9a7b56] font-serif font-semibold text-sm">{property.price}</span>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 text-xs bg-red-50 text-red-600 rounded-lg border border-red-200">
                  {errorMessage}
                </div>
              )}

              {/* Form Fields */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#64676f] mb-1.5">
                  Full Name *
                </label>
                <div className="flex items-center gap-2 border border-[#ded9cf] rounded-xl px-3.5 py-2.5 focus-within:border-[#9a7b56] focus-within:ring-1 focus-within:ring-[#9a7b56]">
                  <User className="w-4 h-4 text-[#9497a0]" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Aditya Sharma"
                    className="w-full text-sm text-[#121316] placeholder-[#9497a0] bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#64676f] mb-1.5">
                    Email Address *
                  </label>
                  <div className="flex items-center gap-2 border border-[#ded9cf] rounded-xl px-3.5 py-2.5 focus-within:border-[#9a7b56] focus-within:ring-1 focus-within:ring-[#9a7b56]">
                    <Mail className="w-4 h-4 text-[#9497a0]" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="aditya@example.com"
                      className="w-full text-sm text-[#121316] placeholder-[#9497a0] bg-transparent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#64676f] mb-1.5">
                    Phone (Optional)
                  </label>
                  <div className="flex items-center gap-2 border border-[#ded9cf] rounded-xl px-3.5 py-2.5 focus-within:border-[#9a7b56] focus-within:ring-1 focus-within:ring-[#9a7b56]">
                    <Phone className="w-4 h-4 text-[#9497a0]" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full text-sm text-[#121316] placeholder-[#9497a0] bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#64676f] mb-1.5">
                  Preferred Visit Date *
                </label>
                <div className="flex items-center gap-2 border border-[#ded9cf] rounded-xl px-3.5 py-2.5 focus-within:border-[#9a7b56] focus-within:ring-1 focus-within:ring-[#9a7b56]">
                  <Calendar className="w-4 h-4 text-[#9a7b56]" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full text-sm text-[#121316] bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isLoading}
                  className="w-full bg-[#121316] text-white hover:bg-[#9a7b56] rounded-xl text-xs py-3"
                >
                  Confirm Viewing Appointment
                </Button>
                <p className="text-[11px] text-[#9497a0] text-center mt-2 font-mono">
                  No spam • Direct relationship concierge
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
