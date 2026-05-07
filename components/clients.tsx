"use client";

import Image from "next/image";

const clients = [
  {
    name: "MISR ITALIA",
    image: "/images/Misritalia.jpg",
    desc: "Security solutions for major banks, financial institutions, and ATMs across Egypt, ensuring asset protection and regulatory compliance.",
  },
  {
    name: "HYDE PARK",
    image: "/images/HYDEPARK.jpg",
    desc: "Protecting 5-star hotels, resorts, and tourist destinations with discreet, professional security services for guest safety.",
  },
  {
    name: "IVORY PLAZA",
    image: "/images/IVORYPLAZA.jpg",
    desc: "Securing factories, warehouses, and production facilities with comprehensive industrial security protocols.",
  },
  {
    name: "AHL MASR",
    image: "/images/AHLMASR.jpg",
    desc: "Providing high-level security for government buildings, embassies, and diplomatic missions.",
  },
  {
    name: "EMAAR PROPERTIES",
    image: "/images/EMAAR.jpg",
    desc: "Managing security for major concerts, conferences, exhibitions, and sporting events with thousands of attendees.",
  },
  {
    name: "AROMA-The Real SOKHNA",
    image: "/images/AROMA.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "AKAM ALRAJHI",
    image: "/images/akamelrajhi.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "LAND MARK",
    image: "/images/LANDMARK.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "SMART VILLAGE",
    image: "/images/SMARTVILLAGE.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "NMDC",
    image: "/images/NDMC.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "SILVER PALM CAPITAL",
    image: "/images/SILVERPALM.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
  {
    name: "CARITAS",
    image: "/images/CARITAS.jpg",
    desc: "Protecting luxury residential compounds, commercial towers, and construction sites.",
  },
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 px-6 md:px-10 text-center">
      <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-primary mb-6">
        Companies & Industries We Work With
      </h2>

      <p data-aos="fade-up" className="max-w-3xl mx-auto text-secondary-foreground leading-relaxed mb-12">
        Trusted by leading organizations across Egypt and internationally. We provide
        elite security solutions to a diverse range of sectors.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {clients.map((client, index) => (
          <div key={index} data-aos="fade-up" className="glass-card overflow-hidden text-left">
            <div className="relative h-60 bg-black/50">
              <Image
                src={client.image}
                alt={client.name}
                fill
                className="object-contain transition-transform duration-400 hover:scale-105"
              />
            </div>
            <div className="p-5 bg-black/80">
              <h3 className="text-lg font-bold text-primary mb-2">{client.name}</h3>
              <p className="text-secondary-foreground text-sm leading-relaxed">
                {client.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
