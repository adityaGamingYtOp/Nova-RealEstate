"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Phone, Mail, MapPin, Clock, CheckCircle2, MessageSquare, Video } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyInterest: "Serein Residences",
    timeframe: "Within 3 Months",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block">
            Private Office & Salon
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium">
            Schedule a Private Consultation.
          </h1>
          <p className="text-sm sm:text-base text-[#64676f] leading-relaxed">
            Connect directly with an Aurelis client partner to arrange physical site viewings, discuss custom interior revisions, or receive confidential investor memorandums.
          </p>
        </div>

        {/* 2-Column Split: Contact Details & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (5 cols): Contact Information & Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-3xl bg-[#fbfbf9] border border-[#eeece6] space-y-6">
              <h2 className="font-serif text-2xl text-[#121316]">
                Dumas Coast Client Atelier
              </h2>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9a7b56] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#121316] block">Address:</span>
                    <span className="text-[#64676f]">Plot 14, Dumas Coastal Enclave, Surat, Gujarat 395007</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9a7b56] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#121316] block">Direct Telephone:</span>
                    <a href="tel:+912612984400" className="text-[#9a7b56] font-mono hover:underline">
                      +91 261 298 4400
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#9a7b56] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#121316] block">WhatsApp Concierge:</span>
                    <a href="https://wa.me/919825088200" className="text-[#9a7b56] font-mono hover:underline">
                      +91 98250 88200
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9a7b56] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#121316] block">Private Office:</span>
                    <a href="mailto:concierge@aurelis.in" className="text-[#9a7b56] hover:underline font-mono">
                      concierge@aurelis.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#9a7b56] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#121316] block">Salon Hours:</span>
                    <span className="text-[#64676f]">Monday – Saturday: 10:00 – 19:00 IST (By Prior Invitation)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy Guarantee */}
            <div className="p-5 rounded-2xl bg-[#f4f3ef] border border-[#ded9cf] text-xs text-[#64676f] space-y-1">
              <span className="font-semibold text-[#121316] block font-mono uppercase tracking-wider text-[11px]">
                Confidentiality Protocol
              </span>
              <p>
                All client consultations, NDA requirements, and asset acquisition inquiries are managed under rigorous non-disclosure protections.
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Consultation Form */}
          <div className="lg:col-span-7 bg-[#fbfbf9] p-8 sm:p-10 rounded-3xl border border-[#ded9cf] shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-[#121316]">
                    Request Private Viewing or Information
                  </h3>
                  <p className="text-xs text-[#64676f] mt-1">
                    Fill out the memorandum below and an Aurelis partner will respond within two business hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#121316]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#eeece6] text-xs text-[#121316] focus:outline-none focus:border-[#9a7b56]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#121316]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. v.mehta@holding.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#eeece6] text-xs text-[#121316] focus:outline-none focus:border-[#9a7b56]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#121316]">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98250 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#eeece6] text-xs text-[#121316] focus:outline-none focus:border-[#9a7b56]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#121316]">
                      Residence of Interest
                    </label>
                    <select
                      value={formData.propertyInterest}
                      onChange={(e) => setFormData({ ...formData, propertyInterest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#eeece6] text-xs text-[#121316] focus:outline-none focus:border-[#9a7b56]"
                    >
                      <option value="Serein Residences">Serein Residences (Dumas Coast)</option>
                      <option value="The Veridian Pavilion">The Veridian Pavilion (Vesu Canal)</option>
                      <option value="Albus Coastal Estate">Albus Coastal Estate (Sultanpur)</option>
                      <option value="Lumina Sky Mansion">Lumina Sky Mansion (City Light)</option>
                      <option value="Pavilions on Tapi">Pavilions on Tapi (Riverfront)</option>
                      <option value="Palais Blanc Residence">Palais Blanc Residence (Piplod)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#121316]">
                    Specific Requirements or Preferred Tour Date
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Provide any specific requirements, timing preferences, or architectural inquiries..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#eeece6] text-xs text-[#121316] focus:outline-none focus:border-[#9a7b56]"
                  />
                </div>

                <Button variant="primary" size="md" type="submit" className="w-full bg-[#121316] hover:bg-[#9a7b56] text-xs">
                  Submit Confidential Inquiry
                </Button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#f7f3ec] text-[#9a7b56] flex items-center justify-center mx-auto border border-[#ded9cf]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-[#121316]">
                  Inquiry Logged (Portfolio Demonstration)
                </h3>
                <p className="text-xs sm:text-sm text-[#64676f] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-[#121316]">{formData.name}</span>. Your demonstration inquiry regarding <span className="font-semibold text-[#121316]">{formData.propertyInterest}</span> has been simulated successfully.
                </p>
                <div className="p-3 rounded-xl bg-[#f7f3ec] border border-[#ded9cf] text-[11px] font-mono text-[#7a5f3d] max-w-md mx-auto">
                  Notice: No real message or email was dispatched. This website is an architectural portfolio demonstration developed by NovaCreatives.
                </div>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    className="text-xs border-[#ded9cf]"
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
