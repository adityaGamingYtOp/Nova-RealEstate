"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero Elements Entrance: Title lines, search bar, and stats
      gsap.fromTo(
        ".hero-anim-title",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.15 }
      );

      gsap.fromTo(
        ".hero-anim-search",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.3, ease: "power2.out" }
      );

      gsap.fromTo(
        ".hero-anim-stat",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.5, stagger: 0.1, ease: "power2.out" }
      );

      gsap.fromTo(
        ".hero-anim-image",
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, delay: 0.2, ease: "power3.out" }
      );

      // 2. ScrollTrigger: Reveal section headers
      gsap.utils.toArray<HTMLElement>(".scroll-reveal-header").forEach((header) => {
        gsap.fromTo(
          header,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: header,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // 3. ScrollTrigger: Stagger property cards in catalog & homepage
      const cards = gsap.utils.toArray<HTMLElement>(".scroll-reveal-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 4. ScrollTrigger: Value section visual & accordion
      const valueImg = document.querySelector(".scroll-reveal-value-img");
      const valueContent = document.querySelector(".scroll-reveal-value-content");
      if (valueImg && valueContent) {
        gsap.fromTo(
          valueImg,
          { x: -35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: valueImg,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          valueContent,
          { x: 35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: valueContent,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 5. ScrollTrigger: Contact 2x2 mode cards
      const contactCards = gsap.utils.toArray<HTMLElement>(".scroll-reveal-contact-card");
      if (contactCards.length > 0) {
        gsap.fromTo(
          contactCards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contactCards[0],
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, containerRef);

    return () => {
      ctx.revert(); // GSAP context cleanup on unmount
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
