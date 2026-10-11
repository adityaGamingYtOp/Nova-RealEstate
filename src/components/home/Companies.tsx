import React from "react";
import { Building, ShieldCheck, Compass, CheckCircle2, Award } from "lucide-react";

export function Companies() {
  const partners = [
    {
      name: "Architectural Studio",
      sub: "Bespoke Master Planning",
      icon: Building,
    },
    {
      name: "Engineering Guild",
      sub: "Structural Feasibility",
      icon: Compass,
    },
    {
      name: "Environmental Design",
      sub: "Passive Climate Modeling",
      icon: ShieldCheck,
    },
    {
      name: "Interior Atelier",
      sub: "Custom Travertine & Teak",
      icon: Award,
    },
    {
      name: "Quality Assurance",
      sub: "Handover Inspection Protocol",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-12 bg-[#fbfbf9] border-y border-[#eeece6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-center text-[11px] font-mono uppercase tracking-[0.25em] text-[#9497a0] mb-8">
          Illustrative Architectural & Engineering Disciplines • Portfolio Demo
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#eeece6] shadow-xs hover:border-[#ded9cf] transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-[#f4f3ef] flex items-center justify-center text-[#ff6200] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#121316] truncate">
                    {partner.name}
                  </div>
                  <div className="text-[10px] text-[#9497a0] truncate font-mono">
                    {partner.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
