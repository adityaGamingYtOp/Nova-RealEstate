import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
            Privacy Policy & Data Discretion.
          </h1>
          <p className="text-xs text-[#64676f] font-mono">
            Effective Date: March 2026 • Surat, Gujarat, India
          </p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-8 text-sm text-[#64676f] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              1. Commitment to Discretion
            </h2>
            <p>
              Aurelis Developments operates under the highest standard of client confidentiality. As an ultra-luxury real estate developer catering to family offices, business principals, and private connoisseurs, we treat all communications, scheduling records, and identity information as strictly privileged.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              2. Data Collected
            </h2>
            <p>
              We collect information that you explicitly provide when booking private viewings, requesting architectural specifications, or corresponding with our concierge:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Full Name, verified phone numbers, and official correspondence email addresses.</li>
              <li>Scheduling availability and site viewing preferences.</li>
              <li>Specific residential requirements, lot dimensions, and custom finishing criteria.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              3. Protection & Non-Disclosure
            </h2>
            <p>
              We do not sell, rent, monetize, or publicly share personal client data with marketing networks or unaffiliated third parties. Information is used exclusively by our certified architectural partners and sales directors to coordinate site consultations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#121316] font-medium">
              4. Contact the Data Protection Officer
            </h2>
            <p>
              For inquiries regarding personal data retention or erasure requests, contact our compliance office at <a href="mailto:privacy@aurelis.in" className="text-[#9a7b56] underline font-mono">privacy@aurelis.in</a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
