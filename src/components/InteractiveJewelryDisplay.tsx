"use client";

import { useState } from "react";
import Image from "next/image";

const jewelryItems = [
  {
    id: "haram",
    name: "Heritage Glow Haram",
    designs: [
      {
        title: "Exquisite Haram Collection",
        price: "Rs. 1,00,000/-",
        image: "/haram1.jpg",
      },
      {
        title: "The Charm of Harams",
        price: "Rs. 1,20,000/-",
        image: "/haram2.jpg",
      },
    ],
  },
  {
    id: "necklace",
    name: "Royal Temple Necklace",
    designs: [
      {
        title: "Divine Temple Necklace",
        price: "Rs. 85,000/-",
        image: "/necklace1.jpg",
      },
      {
        title: "Antique Grace Necklace",
        price: "Rs. 92,000/-",
        image: "/necklace2.jpg",
      },
    ],
  },
  {
    id: "bangles",
    name: "Classic Bridal Bangles",
    designs: [
      {
        title: "Traditional Bridal Bangles",
        price: "Rs. 45,000/-",
        image: "/bangles1.jpg",
      },
      {
        title: "Royal Heritage Bangles",
        price: "Rs. 55,000/-",
        image: "/bangles2.jpg",
      },
    ],
  },
];

export default function InteractiveJewelryDisplay() {
  // ✅ Always copy the object to trigger re-render
  const [selected, setSelected] = useState({ ...jewelryItems[0] });

  const handleSelect = (item: any) => {
    // Spread into new object ensures React recognizes the change
    setSelected({ ...item });
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center bg-[#8B0047] text-white p-4 transition-all">
      {/* LEFT SIDE - Model Image */}
      <div className="relative w-full lg:w-1/2 max-w-[500px]">
        <Image
          src="/interactiveGirlImage.png"
          alt="Model wearing jewelry"
          width={500}
          height={650}
          className="rounded-lg"
        />

        {/* Hotspots */}
        <button
          className="absolute top-[48%] left-[45%] bg-white text-[#8B0047] rounded-full w-6 h-6 flex items-center justify-center shadow-lg hover:scale-110 transition"
          onClick={() => handleSelect(jewelryItems[0])}
          title="Haram"
        >
          +
        </button>

        <button
          className="absolute top-[40%] left-[50%] bg-white text-[#8B0047] rounded-full w-6 h-6 flex items-center justify-center shadow-lg hover:scale-110 transition"
          onClick={() => handleSelect(jewelryItems[1])}
          title="Necklace"
        >
          +
        </button>

        <button
          className="absolute top-[65%] left-[40%] bg-white text-[#8B0047] rounded-full w-6 h-6 flex items-center justify-center shadow-lg hover:scale-110 transition"
          onClick={() => handleSelect(jewelryItems[2])}
          title="Bangles"
        >
          +
        </button>
      </div>

      {/* RIGHT SIDE - Product Details */}
      <div className="mt-8 lg:mt-0 lg:ml-16 text-center transition-all duration-500">
        <h2 className="text-5xl font-medium mb-6">{selected.name}</h2>

        {/* Multiple Designs */}
        <div className="flex flex-col sm:flex-row justify-center gap-8">
          {selected.designs.map((design, index) => (
            <div
              key={index}
              className="bg-white text-[#8B0047] p-4 rounded-xl shadow-lg w-[250px] hover:scale-105 transition"
            >
              <Image
                src={design.image}
                alt={design.title}
                width={250}
                height={250}
                className="rounded-lg object-cover"
              />
              <h3 className="text-lg font-semibold mt-4">{design.title}</h3>
              <p className="text-base font-bold mt-2">{design.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
