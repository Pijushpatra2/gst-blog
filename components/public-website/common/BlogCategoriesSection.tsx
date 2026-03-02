"use client";

import {
  FileText,
  Calculator,
  Landmark,
  TrendingUp,
  BookOpen,
} from "lucide-react";

export default function BlogCategoriesSection() {
  return (
    <section className="w-full bg-[#f5f7fa] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-16">
          Explore GST & Tax Blog Categories
        </h2>

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT LARGE CARD */}
          <div className="lg:col-span-1">
            <div className="relative group min-h-[450px] rounded-[40px] overflow-hidden">

              {/* Background Image */}
              <img
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
                alt="GST Filing"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/55" />

              {/* Content */}
              <div className="relative z-10 p-10 h-full flex flex-col justify-between text-white">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                  <Calculator size={22} />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mt-6">
                    GST Filing & Returns
                  </h3>
                  <p className="mt-3 text-white/80">
                    Complete guides on GSTR-1, GSTR-3B, annual returns,
                    compliance deadlines, and filing procedures.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT GRID */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">

            {/* Card 1 */}
            <div className="relative group rounded-[32px] overflow-hidden min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85"
                alt="GST Registration"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <h3 className="text-xl font-semibold mt-6">
                  GST Registration
                </h3>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative group rounded-[32px] overflow-hidden min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
                alt="Tax Planning"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <TrendingUp size={18} />
                </div>
                <h3 className="text-xl font-semibold mt-6">
                  Tax Planning & Compliance
                </h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative group rounded-[32px] overflow-hidden min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
                alt="Business Advisory"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Landmark size={18} />
                </div>
                <h3 className="text-xl font-semibold mt-6">
                  Business Advisory
                </h3>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative group rounded-[32px] overflow-hidden min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
                alt="GST Updates"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <BookOpen size={18} />
                </div>
                <h3 className="text-xl font-semibold mt-6">
                  GST News & Updates
                </h3>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}