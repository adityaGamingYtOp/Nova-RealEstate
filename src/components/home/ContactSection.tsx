"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, MessageSquare, Video, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const contactModes = [
    {
      id: "call",
      title: "Direct Voice",
      detail: "+91 261 298 4400",
      description: "Direct line to our senior client partner in Surat.",
      icon: Phone,
      actionText: "Call Now",
      onClick: () => {
        window.location.href = "tel:+912612984400";
      },
    },
    {
      id: "chat",
      title: "WhatsApp Concierge",
      detail: "+91 98250 88200",
      description: "Instant encrypted responses with floor plans & specs.",
      icon: MessageSquare,
      actionText: "Message Now",
      onClick: () => {
        window.open("https://wa.me/919825088200?text=Hello%20Aurelis%2C%20I%20would%20like%20to%20inquire%20about%20your%20residences.", "_blank");
      },
    },
    {
      id: "video",
      title: "Virtual Walkthrough",
      detail: "Daily 10:00 - 19:00",
      description: "Scheduled 1-on-1 4K interactive BIM architectural tour.",
      icon: Video,
      actionText: "Schedule Call",
      onClick: () => {
        setActiveAction("video");
      },
    },
    {
      id: "email",
      title: "Private Office",
      detail: "concierge@aurelis.in",
      description: "Formal acquisition briefs & bespoke architectural requests.",
      icon: Mail,
      actionText: "Send Mail",
      onClick: () => {
        window.location.href = "mailto:concierge@aurelis.in?subject=Private%20Portfolio%20Inquiry%20-%20Aurelis";
      },
    },
  ];

  return (
    <section id="contact-us" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-b border-[#eeece6]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Contact Information & Interaction Modes */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block mb-2">
              04 / Contact & Concierge
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium leading-tight">
              Easy to Connect. Dedicated to Discretion.
            </h2>
            <p className="text-sm sm:text-base text-[#64676f] mt-3 leading-relaxed max-w-xl">
              We are constantly at your service to curate bespoke site walkthroughs, share physical scale models, or answer engineering specifications for your future home.
            </p>
          </div>

          {/* 2x2 Interactive Contact Modes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <div
                  key={mode.id}
                  className="scroll-reveal-contact-card p-5 rounded-2xl bg-[#fbfbf9] border border-[#eeece6] hover:border-[#ded9cf] hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#eeece6] flex items-center justify-center text-[#9a7b56] shadow-2xs group-hover:bg-[#121316] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#121316]">
                          {mode.title}
                        </h3>
                        <p className="text-xs font-mono text-[#9a7b56]">
                          {mode.detail}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#64676f] leading-relaxed">
                      {mode.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-[#eeece6]">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={mode.onClick}
                      className="w-full text-xs font-mono tracking-wider border-[#ded9cf] group-hover:border-[#121316] group-hover:bg-[#121316] group-hover:text-white transition-all"
                    >
                      <span>{mode.actionText}</span>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {activeAction === "video" && (
            <div className="p-4 rounded-xl bg-[#f4f3ef] border border-[#9a7b56]/40 flex items-center justify-between text-xs animate-in fade-in">
              <span className="text-[#121316] font-medium">
                Virtual Walkthrough concierge activated. Our team will coordinate your calendar invite.
              </span>
              <button
                onClick={() => setActiveAction(null)}
                className="text-[#9a7b56] hover:underline font-mono ml-3 cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Architectural Framed Image matching Homyz Right Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-t-[140px] rounded-b-3xl overflow-hidden border-8 border-white shadow-2xl bg-[#eeece6]">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
              alt="Aurelis Private Client Salon Surat"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#ded9cf]">
                Private Experience Gallery
              </span>
              <h4 className="font-serif text-lg font-medium">
                Dumas Coast Atelier, Surat
              </h4>
              <p className="text-xs text-white/80">
                Private appointments Monday through Saturday.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
