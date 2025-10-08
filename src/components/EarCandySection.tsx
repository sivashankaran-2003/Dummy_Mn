"use client";

import React from "react";
import Image from "next/image";
import { Heart } from "lucide-react"; // Assuming the heart icon is Lucide or similar

// Sample product data for the small cards
const smallCardsProducts = [
  {
    id: 1,
    img: "/products/set1.jpg", // Using one of your existing placeholders
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
  {
    id: 2,
    img: "/products/earrings1.jpg",
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
  {
    id: 3,
    img: "/products/gift1.jpg",
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
  {
    id: 4,
    img: "/products/earrings2.jpg",
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
  {
    id: 5,
    img: "/products/pendant1.jpg",
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
  {
    id: 6,
    img: "/placeHolder.png", // Another placeholder
    brand: "Diamond Jeanz",
    description: "Jewels of elegance, Priced with Fairness.",
  },
];

const EarCandySection = () => {
  return (
    <section className="max-w-7xl mx-auto py-8">
      {/* Main Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Product Cards Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {smallCardsProducts.map((product) => (
            <div key={product.id}>
              <div
                className="bg-white border-2 border-amberCustom rounded-lg overflow-hidden relative  hover:scale-105 transition hover:shadow-2xl cursor-pointer"
              >
                <div className="relative bg-neutral-50 h-48 flex items-center justify-center">
                  <Image
                    src={product.img}
                    alt={product.brand}
                    width={150}
                    height={150}
                    objectFit="contain"
                    className="w-full h-full object-contain p-4" // Added padding to image
                  />
                  <div className="absolute top-2 left-2 p-1 rounded-full bg-white shadow-sm">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  </div>
                </div>
              </div>
              <div className="p-3">
                <p className="font-semibold text-rose-700 text-base">
                  {product.brand}
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Featured Ear Candy Image Card */}
        <div className="lg:col-span-1 relative rounded-lg overflow-hidden shadow-lg min-h-[400px]">
          <Image
            src="/earrings-model.jpg" // Replace with your actual image path
            alt="Ear Candy - Elegant Earrings"
            layout="fill"
            objectFit="cover"
            className="absolute z-0"
          />
          {/* Overlay content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white z-10 bg-gradient-to-t from-black via-transparent to-transparent">
            <p className="text-xs font-light tracking-wide mb-2 text-neutral-200">
              Cute Earrings Diamonds
            </p>
            <h3 className="text-4xl font-serif font-bold leading-tight drop-shadow-md">
              Ear Candy
            </h3>
            <p className="text-sm font-light italic mt-2 drop-shadow-md">
              Little details,
              <br />
              Lasting Impressions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarCandySection;
