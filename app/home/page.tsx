"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Leadership from "@/components/leadership";
import Clients from "@/components/clients";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function HomePage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Leadership />
      <Clients />
      <Contact />
      <Footer />
    </main>
  );
}
