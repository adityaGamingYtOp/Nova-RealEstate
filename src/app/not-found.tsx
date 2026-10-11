import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 flex items-center justify-center py-32 px-6 text-center">
        <div className="max-w-md space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#f4f3ef] border border-[#eeece6] flex items-center justify-center text-[#9a7b56] mx-auto shadow-2xs">
            <Building2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#9a7b56] block">
              Error 404 • Page Not Located
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#121316] font-medium">
              Residence Out of Reach.
            </h1>
            <p className="text-sm text-[#64676f] leading-relaxed">
              The architectural portfolio page or address you are attempting to view does not exist or has been relocated to our private archives.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full bg-[#121316] text-xs">
                Return to Overview
              </Button>
            </Link>
            <Link href="/projects" className="w-full sm:w-auto">
              <Button variant="outline" size="md" className="w-full border-[#ded9cf] text-xs">
                Browse Residences
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
