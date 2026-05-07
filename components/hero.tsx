"use client";

export default function Hero() {
  return (
    <section className="relative h-screen">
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="absolute top-[40%] left-[10%] z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
          Elite Security Solutions
        </h1>
        <p className="text-lg md:text-xl text-secondary-foreground">
          Precision. Discipline. Total Protection.
        </p>
      </div>
    </section>
  );
}
