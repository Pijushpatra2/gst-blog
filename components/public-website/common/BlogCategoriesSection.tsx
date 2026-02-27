"use client";

import {
  Code2,
  Rocket,
  Palette,
  LineChart,
  BookOpen,
} from "lucide-react";

export default function BlogCategoriesSection() {
  return (
    <section className="w-full bg-[#f4f4f4] py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-16">
          Explore Our Blog Categories
        </h2>

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT LARGE CARD */}
          <div className="lg:col-span-1">
            <div className="relative h-full min-h-[420px] rounded-[40px] bg-[#dfe7ef] p-10 flex flex-col justify-between overflow-hidden">
              
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Code2 size={22} />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-2xl font-semibold mt-6">
                  Web Development
                </h3>
                <p className="mt-3 text-gray-700">
                  In-depth tutorials, frameworks, backend architecture,
                  performance optimization and modern full-stack development.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE GRID */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
            
            {/* Card 1 */}
            <div className="rounded-[32px] bg-[#d9e1dc] p-8 min-h-[200px] flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Rocket size={20} />
              </div>
              <h3 className="text-xl font-semibold mt-6">
                Startups & SaaS
              </h3>
            </div>

            {/* Card 2 */}
            <div className="rounded-[32px] bg-[#e9dfd3] p-8 min-h-[200px] flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Palette size={20} />
              </div>
              <h3 className="text-xl font-semibold mt-6">
                UI / UX Design
              </h3>
            </div>

            {/* Card 3 */}
            <div className="rounded-[32px] bg-[#dfe3e8] p-8 min-h-[200px] flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <LineChart size={20} />
              </div>
              <h3 className="text-xl font-semibold mt-6">
                Digital Marketing
              </h3>
            </div>

            {/* Card 4 */}
            <div className="rounded-[32px] bg-[#e5e8ee] p-8 min-h-[200px] flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <BookOpen size={20} />
              </div>
              <h3 className="text-xl font-semibold mt-6">
                Tech Guides & Resources
              </h3>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}