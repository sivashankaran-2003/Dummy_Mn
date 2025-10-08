"use client";

import React, { useState } from "react";

const CuratedClassics = () => {
  const categories = [
    "Gift Collections",
    "Daily Wear",
    "Casual Wear",
    "Couple Wear",
    "Traditional Wear",
  ] as const;

  type Category = (typeof categories)[number];

  const products: Record<Category, { title: string; description: string; image: string }[]> = {
    "Gift Collections": [
      {
        title: "Elegant Gift Necklace",
        description: "Jewels of elegance.\nPriced with Fairness.",
        image: "/earrings-gold.jpg",
      },
      {
        title: "Luxury Bracelet Set",
        description: "Perfect for every celebration.",
        image: "/earrings-gold.jpg",
      },
    ],
    "Daily Wear": [
      {
        title: "Simple Gold Earrings",
        description: "Effortless elegance for every day.",
        image: "/earrings-gold.jpg",
      },
    ],
    "Casual Wear": [
      {
        title: "Stylish Chain",
        description: "Modern and minimal designs.",
        image: "/earrings-gold.jpg",
      },
    ],
    "Couple Wear": [
      {
        title: "Matching Rings",
        description: "For timeless togetherness.",
        image: "/earrings-gold.jpg",
      },
    ],
    "Traditional Wear": [
      {
        title: "Temple Necklace",
        description: "Classic craftsmanship revived.",
        image: "/earrings-gold.jpg",
      },
    ],
  };

  const [selectedCategory, setSelectedCategory] = useState<Category>("Gift Collections");

  return (
    <section className=" py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-2xl sm:text-5xl font-serif font-bold text-rose-800 mb-4">
          Curated Classics
        </h2>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 text-sm font-medium rounded-lg shadow-md transition-colors ${
                selectedCategory === category
                  ? "bg-rose-800 text-white"
                  : "bg-rose-200 hover:bg-rose-300 text-rose-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {products[selectedCategory].map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border-2 border-amber-300 p-6 hover:shadow-lg transition-shadow"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-56 w-full object-cover rounded-md mb-4"
              />
              <div className="text-center">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CuratedClassics;
