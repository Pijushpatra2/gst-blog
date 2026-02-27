"use client";

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CallToActionSection() {
  const router = useRouter();

  return (
    <section className="relative w-full h-[300px] md:h-[450px] overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
          alt="Team working in office"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <div className="text-center max-w-4xl text-white">

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Looking for expert solutions? Let’s talk!
          </h2>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-10">
            Whether you’re planning a new project or optimizing an existing one, 
            our team is ready to help you turn ideas into impactful digital solutions. 
            Let’s discuss how Stack Decode can bring your vision to life.
          </p>

          {/* Button */}
          <button
            onClick={() => router.push("/contact")}
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Schedule Consultation
            <ChevronRight size={18} />
          </button>

        </div>
      </div>
    </section>
  );
}