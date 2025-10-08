"use client";

import React from "react";
// Importing necessary icons from lucide-react
import { Handshake, ShieldCheck, Heart, Gem } from "lucide-react";

// Data structure for the value propositions
const valuePropositions = [
  {
    icon: Handshake,
    title: "Trust of MN Jewel Park",
    description: "A Legacy of 40+ years in Jewellery craft.",
  },
  {
    icon: ShieldCheck,
    title: "100% Transparency",
    description: "Authenticity carved in Every Detail.",
  },
  {
    icon: Heart,
    title: "Designed with Soul",
    description: "With Love in every detail, made to be Treasured.",
  },
  {
    icon: Gem, // Using Gem as a placeholder for the Pure Value icon
    title: "Pure Value",
    description: "Jewels of elegance, priced with fairness.",
  },
];

const ValuePropositionSection = () => {
  // Define a custom Tailwind color variable for the deep maroon background
  // NOTE: You must define 'bg-maroonCustom' in your tailwind.config.js file

  return (
    <section className={`w-full bg-secondary`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  divide-x 
      ">
        {valuePropositions.map((item, index) => (
          // Feature Column
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center text-white px-6 py-4 border-l-1 border-r-1 border-amberCustom border-opacity"
          >
            {/* Icon */}
            <div className="mb-4">
              <item.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold tracking-wide uppercase mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-sm font-light leading-relaxed opacity-80 max-w-xs">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValuePropositionSection;