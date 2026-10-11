import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-4xl mx-auto w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9a7b56] hover:underline uppercase tracking-wider mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-4 mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#9a7b56] block">
            Legal & Governance
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium">
            Terms of Presentation & Acquisition.
          </h1>
          <p className="text-xs text-[#64676f] font-mono">
            Applicable for all Aurelis Developments Portfolios • Surat, Gujarat
          </p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-8 text-sm text-[#64676f] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              1. Illustrative Portfolio Demo Notice
            </h2>
            <p>
              This website is an illustrative design and technology demonstration created by NovaCreatives. Real-world property purchases in India require statutory registration under the Real Estate (Regulation and Development) Act, 2016 (RERA). All floor plans, property titles, and pricing structures shown are artistic concepts for evaluation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              2. Architectural Renderings & Artistic Impressions
            </h2>
            <p>
              Renderings, 3D visualizations, material swatches, and interior layouts shown on this website represent conceptual architectural intent and artistic design impressions. Final built specifications are governed strictly by the formal Agreement for Sale executed between the developer and the purchaser.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              3. Private Site Walkthrough Protocol
            </h2>
            <p>
              Site visits to ongoing construction compounds in Dumas, Vesu, and Adajan are subject to mandatory safety clearances and escorted private entry. Unscheduled access is strictly prohibited for security and liability compliance.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
