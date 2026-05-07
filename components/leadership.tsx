"use client";

import Image from "next/image";

const leaders = [
  {
    name: "Mohamed Ibrahim",
    title: "General Manager",
    image: "/images/founder1.jpg",
    achievements: [
      "13 years of military experience",
      "Holds a Master's degree in Business Administration (MBA) from the BUE university.",
    ],
  },
  {
    name: "Major General / Wael Elessawy",
    title: "Chairman",
    image: "/images/founder2.jpg",
    achievements: [
      "Highly experienced Major General (Retired) with a distinguished career in military leadership and diplomatic roles.",
      "Expertise as a Defense Attache in Moscow, demonstrating exceptional strategic planning, international relations, and communication skills.",
      "Proven ability to manage complex security operations and navigate high-stakes environments.",
      "Seeking a managerial position in security or public relations management to leverage extensive experience in leadership and global communication.",
    ],
  },
];

export default function Leadership() {
  return (
    <section id="founders" className="py-24 px-6 md:px-10 bg-secondary">
      <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
        Leadership
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {leaders.map((leader, index) => (
          <div key={index} className="glass-card p-6 text-center">
            <div className="relative w-full h-96 mb-4 rounded-xl overflow-hidden">
              <Image
                src={leader.image}
                alt={leader.name}
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-primary mb-1">{leader.name}</h3>
            <p className="text-secondary-foreground mb-4">{leader.title}</p>
            <ul className="text-sm text-secondary-foreground text-left space-y-2">
              {leader.achievements.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
