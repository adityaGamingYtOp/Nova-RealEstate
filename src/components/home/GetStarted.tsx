"use client";

import React, { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function GetStarted() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section id="get-started" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden bg-[#1f3e72] text-white p-8 sm:p-14 md:p-16 text-center border-4 border-[#2c5294] shadow-2xl">
        {/* Subtle decorative background gradient */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#ded9cf]">
            Private Portfolio Access
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-tight">
            Get Started with Aurelis
          </h2>

          <p className="text-sm sm:text-base text-[#d1d5db] leading-relaxed max-w-lg mx-auto">
            Subscribe to receive confidential off-market releases, private architectural previews, and bespoke pricing memorandums directly to your inbox.
          </p>

          {!subscribed ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-md mx-auto pt-4"
            >
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter your private email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-xs focus:outline-none focus:ring-2 focus:ring-white/40 backdrop-blur-md"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-white text-[#1f3e72] hover:bg-[#f4f3ef] font-semibold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer shrink-0"
              >
                Get Started
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-xl bg-white/15 border border-white/30 max-w-md mx-auto space-y-2 text-xs text-white">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#ff9233] shrink-0" />
                <span>Demo Registration Recorded for {email}</span>
              </div>
              <p className="text-[11px] text-white/70 font-mono">
                Illustrative portfolio demo • No automated mailing list or backend dispatch configured.
              </p>
            </div>
          )}

          <div className="text-[11px] font-mono text-white/60 pt-2">
            Illustrative Portfolio Concept • NovaCreatives Demo Showcase
          </div>
        </div>
      </div>
    </section>
  );
}
