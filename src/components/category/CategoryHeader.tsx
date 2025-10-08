"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  {
    name: "Bracelet",
    image: "/images/bracelet.jpg",
  },
  {
    name: "Rings Set",
    image: "/images/ringset.jpg",
  },
  {
    name: "Rings",
    image: "/images/rings.jpg",
  },
  {
    name: "Pendent",
    image: "/images/pendent.jpg",
  },
  {
    name: "Chain",
    image: "/images/chain.jpg",
  },
  {
    name: "Nosepin",
    image: "/images/nosepin.jpg",
  },
  {
    name: "Earrings",
    image: "/images/earrings.jpg",
  },
];

export default function CategoryHeader() {
  const [startIndex, setStartIndex] = useState(0);

  // Responsive visible count
  const getVisibleCount = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 2; // Mobile
      if (window.innerWidth < 1024) return 4; // Tablet
      return 6; // Desktop
    }
    return 6;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());

  // Update visible count on resize
  useState(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => setVisibleCount(getVisibleCount());
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % categories.length);
  };

  const visibleCategories = categories
    .slice(startIndex, startIndex + visibleCount)
    .concat(
      startIndex + visibleCount > categories.length
        ? categories.slice(0, (startIndex + visibleCount) % categories.length)
        : []
    );

  return (
    <div className="w-full flex flex-col items-center py-6 sm:py-8 lg:py-10 bg-[#FFF8F5] border-t-2 border-[#D4AF37]">
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#7B0046] tracking-wide mb-6 sm:mb-8 lg:mb-10 px-4">
        Gold Jewelry
      </h2>

      <div className="relative flex items-center justify-center  w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className=" bg-white border-2 border-[#D4AF37] text-[#D4AF37] rounded-full p-1.5 sm:p-2 hover:bg-[#D4AF37] hover:text-white transition shadow-md"
          aria-label="Previous category"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Category Items */}
        <div className="flex gap-10  sm:gap-10 lg:gap-10 px-5 sm:px-12 lg:px-16 py-4">
          {visibleCategories.map((cat, index) => (
            <div
              key={`${cat.name}-${index}`}
              className="flex flex-col items-center group cursor-pointer flex-shrink-0"
            >
              {/* Diamond Shape Container */}
              <div className="flex items-center justify-center">
                <div className="relative w-15 h-15 sm:w-20 sm:h-20 mb-2 group">
                  <div className="absolute inset-0 rotate-45 overflow-hidden border-2 border-[#D4AF37] shadow-md group-hover:border-[#7B0046] transition-all duration-300">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-125 group-hover:scale-150 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Category Name */}
              <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#7B0046] font-medium text-center group-hover:text-[#D4AF37] transition-colors">
                {cat.name}
              </p>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className=" bg-white border-2 border-[#D4AF37] text-[#D4AF37] rounded-full p-1.5 sm:p-2 hover:bg-[#D4AF37] hover:text-white transition shadow-md"
          aria-label="Next category"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex gap-2 mt-6 sm:mt-8">
        {categories.map((_, index) => (
          <button
            key={index}
            onClick={() => setStartIndex(index)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
              index === startIndex
                ? "bg-[#7B0046] w-6 sm:w-8"
                : "bg-[#D4AF37]/40"
            }`}
            aria-label={`Go to category ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
