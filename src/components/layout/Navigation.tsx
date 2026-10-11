"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useFavorites } from "@/context/FavoritesContext";

interface NavigationProps {
  favoritesCount?: number;
}

export function Navigation({ favoritesCount: propFavoritesCount }: NavigationProps) {
  const { favoritesCount: contextFavoritesCount } = useFavorites();
  const favoritesCount = propFavoritesCount !== undefined ? propFavoritesCount : contextFavoritesCount;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Residences", href: "/#residencies" },
    { name: "Catalog", href: "/projects" },
    { name: "Why Aurelis", href: "/#value" },
    { name: "Journal", href: "/journal" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md py-4 border-b border-[#eeece6] shadow-[0_2px_16px_rgba(0,0,0,0.04)]"
          : "bg-white py-5 border-b border-[#f4f3ef]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Identity - Clean, Timeless White/Charcoal (Ciel Homes inspired) */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121316]"
        >
          <span className="w-9 h-9 rounded-md bg-[#121316] flex items-center justify-center font-serif text-base tracking-widest text-white group-hover:bg-[#9a7b56] transition-colors shadow-sm">
            A
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.16em] uppercase text-[#121316] font-semibold">
              Aurelis
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#64676f] -mt-1 font-mono">
              Estates • Gujarat
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-8 lg:gap-10"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors hover:text-[#9a7b56] relative py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#121316] ${
                  isActive ? "text-[#121316] font-semibold" : "text-[#64676f]"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#9a7b56]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Favorites Badge & Book Viewing Call to Action */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#residencies"
            className="relative p-2 text-[#64676f] hover:text-[#121316] transition-colors rounded-full hover:bg-black/5"
            aria-label={`View saved favorites (${favoritesCount})`}
          >
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#9a7b56] text-white text-[10px] font-mono rounded-full flex items-center justify-center font-bold">
                {favoritesCount}
              </span>
            )}
          </a>

          <Link href="/contact" tabIndex={-1}>
            <Button
              variant="primary"
              size="sm"
              className="group text-xs bg-[#121316] text-white hover:bg-[#9a7b56] border-[#121316] hover:border-[#9a7b56]"
            >
              <Phone className="w-3.5 h-3.5 mr-2 opacity-80" />
              <span>Book Viewing</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 text-[#121316] hover:bg-black/5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121316] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-white border-b border-[#eeece6] px-6 py-6 shadow-xl transition-all duration-300">
          <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-xl text-[#121316] tracking-wide hover:text-[#9a7b56] transition-colors py-1 border-b border-[#f4f3ef]"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full"
              >
                <Button variant="primary" size="md" className="w-full bg-[#121316]">
                  Book Private Site Viewing
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
