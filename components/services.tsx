"use client";

import Image from "next/image";
import { useState } from "react";
import ServiceModal from "./service-modal";

const services = [
  {
    id: "administrative",
    title: "Administrative Security",
    shortDesc:
      "Securing administrative and commercial facilities, organizing movement and protecting assets through customized plans for each location.",
    fullDesc:
      "Full protection for administrative and commercial facilities including access control, surveillance, and asset protection with customized plans.",
    image: "/images/AdministrativeSecurity.jpg",
    media: [
      { type: "image" as const, url: "/images/admin1.jpg" },
      { type: "image" as const, url: "/images/AdministrativeSecurity.jpg" },
    ],
  },
  {
    id: "industrial",
    title: "Industrial Security",
    shortDesc:
      "Securing factories and industrial sites according to occupational safety standards, including emergency and evacuation planning.",
    fullDesc:
      "Advanced industrial security including safety compliance, hazard monitoring, emergency response planning, and evacuation systems.",
    image: "/images/IndustrialSecurity.jpg",
    media: [{ type: "image" as const, url: "/images/IndustrialSecurity.jpg" }],
  },
  {
    id: "vip-protection",
    title: "VIP Protection",
    shortDesc:
      "Highly trained close protection teams for VIPs and business leaders, operating with advanced behavioral standards and protocols.",
    fullDesc:
      "Elite close protection services with highly trained teams ensuring safety, discretion, and strategic movement planning.",
    image: "/images/PrivateGuarding.jpg",
    media: [{ type: "image" as const, url: "/images/PrivateGuarding.jpg" }],
  },
  {
    id: "airport",
    title: "VIP & Airport Services",
    shortDesc:
      "Airport meet & assist from aircraft full escort through airport procedures secured transportation protection during accommodation, visits and private movements.",
    fullDesc:
      "Complete airport assistance including meet & assist, fast-track procedures, and secure transportation services.",
    image: "/images/VIPAirport.jpg",
    media: [{ type: "image" as const, url: "/images/VIPAirport.jpg" }],
  },
  {
    id: "event",
    title: "Event Security",
    shortDesc:
      "Securing Events such as: Concerts, Conferences, Exhibitions, Festivals and Private Events with full planning for entrances, exits and emergency response.",
    fullDesc:
      "Comprehensive event protection including crowd control, entry management, emergency planning, and risk assessment.",
    image: "/images/EventSecurity.jpg",
    media: [
      { type: "image" as const, url: "/images/event1.jpg" },
      { type: "video" as const, url: "/images/event1.mp4" },
      { type: "video" as const, url: "/images/event2.mp4" },
      { type: "image" as const, url: "/images/EventSecurity.jpg" },
    ],
  },
  {
    id: "systems",
    title: "Security Systems",
    shortDesc:
      "Installing Electronic gates, Turnstile gates, Security barriers and bollards, Metal gates, Inspection checkpoints and Crowd and vehicle flow management systems.",
    fullDesc:
      "Installation of advanced security hardware including gates, barriers, surveillance systems, and smart monitoring solutions.",
    image: "/images/SecurityHardware.jpg",
    media: [{ type: "image" as const, url: "/images/SecurityHardware.jpg" }],
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(
    null
  );

  return (
    <section id="services" className="py-24 px-6 md:px-10 bg-secondary">
      <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
        Service Details
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => setSelectedService(service)}
            className="glass-card overflow-hidden cursor-pointer group"
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-contain transition-transform duration-400 group-hover:scale-105"
              />
            </div>
            <div className="p-5 bg-black/90">
              <h3 className="text-lg font-bold text-primary mb-2">{service.title}</h3>
              <p className="text-secondary-foreground text-sm leading-relaxed opacity-0 max-h-0 overflow-hidden transition-all duration-400 group-hover:opacity-100 group-hover:max-h-40">
                {service.shortDesc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
