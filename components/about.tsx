"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-10 text-center">
      <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-primary mb-6">
        Who We Are
      </h2>

      <p
        data-aos="fade-up"
        className="max-w-3xl mx-auto text-secondary-foreground leading-relaxed mb-12"
      >
        SCUDO is a specialized company providing integrated security solutions, delivering
        elite protection services with discipline, precision, and highly trained teams.
      </p>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div data-aos="fade-up" className="glass-card p-8">
          <h3 className="text-xl font-bold text-primary mb-4">Our Mission</h3>
          <p className="text-secondary-foreground leading-relaxed">
            To deliver integrated security services based on integrity, transparency,
            high-level training, accurate planning, and full professionalism while
            continuously improving performance and service quality.
          </p>
        </div>

        <div data-aos="fade-up" className="glass-card p-8">
          <h3 className="text-xl font-bold text-primary mb-4">Our Vision</h3>
          <p className="text-secondary-foreground leading-relaxed">
            To become one of the most trusted and precise security partners in Egypt and
            internationally, serving institutions, VIPs, and major events according to
            global standards.
          </p>
        </div>
      </div>
    </section>
  );
}
