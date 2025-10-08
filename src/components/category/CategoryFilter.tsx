"use client";

import { useState } from "react";
import { Star, Filter, X } from "lucide-react";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterSection {
  title: string;
  options?: FilterOption[];
  type?: "checkbox" | "rating" | "price";
}

const filterData: FilterSection[] = [
  {
    title: "Metals",
    options: [
      { label: "Rose Gold", value: "rose-gold" },
      { label: "Yellow Gold", value: "yellow-gold" },
      { label: "Platinum", value: "platinum" },
      { label: "Diamond", value: "diamond" },
      { label: "Silver", value: "silver" },
      { label: "Antique Gold", value: "antique-gold" },
      { label: "White Gold", value: "white-gold" },
    ],
  },
  {
    title: "Occasion",
    options: [
      { label: "Daily Ware", value: "daily" },
      { label: "Party Ware", value: "party" },
      { label: "Office Ware", value: "office" },
      { label: "Traditional Ware", value: "traditional" },
      { label: "Wedding Ware", value: "wedding" },
      { label: "Festival Ware", value: "festival" },
    ],
  },
  {
    title: "Gender",
    options: [
      { label: "Female", value: "female" },
      { label: "Man", value: "male" },
      { label: "Unisex", value: "unisex" },
      { label: "Kids & Teens", value: "kids" },
    ],
  },
  {
    title: "Purity",
    options: [
      { label: "22k", value: "22k" },
      { label: "18k", value: "18k" },
      { label: "14k", value: "14k" },
    ],
  },
  {
    title: "Price",
    type: "price",
  },
  {
    title: "Review",
    type: "rating",
  },
];

export default function CategoryFilter() {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [priceRange, setPriceRange] = useState([10000, 90000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = (section: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[section] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [section]: updated };
    });
  };

  const clearFilters = () => {
    setSelectedFilters({});
    setPriceRange([10000, 90000]);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {filterData.map((section) => {
        const enableScroll =
          (section.title === "Metals" || section.title === "Occasion") &&
          (section.options?.length ?? 0) > 5;

        return (
          <div key={section.title}>
            <h3 className="text-lg font-medium text-[#7B0046] mb-2">{section.title}</h3>

            {section.type !== "price" && section.type !== "rating" && section.options && (
              <ul
                className={`space-y-2 pr-1 ${
                  enableScroll
                    ? "max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-[#D4AF37]/60 scrollbar-track-transparent"
                    : ""
                }`}
              >
                {section.options.map((option) => (
                  <li key={option.value} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`${section.title}-${option.value}`}
                      checked={selectedFilters[section.title]?.includes(option.value) || false}
                      onChange={() => toggleFilter(section.title, option.value)}
                      className="accent-[#D4AF37] w-4 h-4 cursor-pointer"
                    />
                    <label
                      htmlFor={`${section.title}-${option.value}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </li>
                ))}
              </ul>
            )}

            {section.type === "price" && (
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm text-gray-700">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="90000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                  className="accent-[#7B0046]"
                />
                <input
                  type="range"
                  min="10000"
                  max="90000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="accent-[#7B0046]"
                />
              </div>
            )}

            {section.type === "rating" && (
              <div className="space-y-2">
                {[5, 4, 3].map((stars) => (
                  <div
                    key={stars}
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => toggleFilter("Review", `${stars}-star`)}
                  >
                    <div className="flex text-[#D4AF37]">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < stars ? "fill-[#D4AF37]" : "fill-none stroke-[#D4AF37]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-700">{stars} Star</span>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-[#D4AF37] mt-3"></div>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile/Tablet Filter Button */}
      <button
        onClick={() => setIsFilterOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 bg-[#7B0046] text-white rounded-full p-4 shadow-lg z-40 flex items-center gap-2 hover:bg-[#5a0033] transition-colors"
      >
        <Filter className="w-5 h-5" />
        <span className="font-medium">Filters</span>
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 px-5 py-6 min-h-screen  sticky top-0">
        <h2 className="text-xl font-semibold text-[#7B0046] border-b border-[#D4AF37] pb-2 mb-4">
          Filter Options
        </h2>
        <FilterContent />
      </aside>

      {/* Mobile/Tablet Modal Overlay */}
      {isFilterOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-sm h-full overflow-y-auto shadow-2xl animate-slide-in">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[#D4AF37] px-5 py-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-semibold text-[#7B0046]">Filter Options</h2>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="text-gray-600 hover:text-[#7B0046] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-5 py-6">
              <FilterContent />
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-[#D4AF37] px-5 py-4 flex gap-3">
              <button
                onClick={clearFilters}
                className="flex-1 px-4 py-2 border border-[#7B0046] text-[#7B0046] rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Clear All
              </button>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 px-4 py-2 bg-[#7B0046] text-white rounded-lg hover:bg-[#5a0033] transition-colors font-medium"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}