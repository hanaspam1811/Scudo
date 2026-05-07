"use client";

import { Instagram, Facebook, Mail, Phone, PhoneCall } from "lucide-react";

const contacts = [
  {
    icon: Instagram,
    label: "@your_instagram",
    href: "#",
  },
  {
    icon: Facebook,
    label: "SCUDO Security",
    href: "https://www.facebook.com/share/1KTWMrPukx/?mibextid=wwXIfr",
  },
  {
    icon: Mail,
    label: "scudo2026@gmail.com",
    href: "mailto:scudo2026@gmail.com",
  },
  {
    icon: Phone,
    label: "+20 115 544 4804",
    href: "tel:+201155444804",
  },
  {
    icon: PhoneCall,
    label: "02 2389 1005",
    href: "tel:0223891005",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-10 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12">
        Contact Us
      </h2>

      <div className="flex flex-col gap-4 items-center">
        {contacts.map((contact, index) => (
          <a
            key={index}
            href={contact.href}
            target={contact.href.startsWith("http") ? "_blank" : undefined}
            rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center gap-3 text-primary text-lg transition-colors hover:text-white"
          >
            <contact.icon size={22} />
            <span>{contact.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
