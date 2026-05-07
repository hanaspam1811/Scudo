"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Shield, ChevronRight } from "lucide-react";

export default function GatewayPage() {
  const [mounted, setMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setAnimateIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/images/video.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div
            className={`relative w-32 h-32 md:w-40 md:h-40 transition-all duration-1000 delay-300 ${
              animateIn ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="SCUDO Security Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Shield Icon */}
        <div
          className={`mb-6 transition-all duration-1000 delay-500 ${
            animateIn ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          <Shield className="w-16 h-16 md:w-20 md:h-20 mx-auto text-primary" strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h1
          className={`text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-4 tracking-tight transition-all duration-1000 delay-700 ${
            animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          SCUDO SECURITY
        </h1>

        {/* Tagline */}
        <p
          className={`text-lg md:text-xl lg:text-2xl text-secondary-foreground mb-12 tracking-widest uppercase transition-all duration-1000 delay-900 ${
            animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Precision. Discipline. Total Protection.
        </p>

        {/* Enter Button */}
        <Link
          href="/home"
          className={`group inline-flex items-center gap-3 px-8 py-4 md:px-12 md:py-5 border-2 border-primary text-primary font-semibold text-lg md:text-xl tracking-wider uppercase transition-all duration-500 hover:bg-primary hover:text-black ${
            animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: animateIn ? "1100ms" : "0ms" }}
        >
          Enter Site
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-2" />
        </Link>

        {/* Decorative Line */}
        <div
          className={`mt-16 flex justify-center transition-all duration-1000 delay-[1300ms] ${
            animateIn ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
    </div>
  );
}
