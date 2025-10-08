'use client'
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';

const products = [
  {
    // imageUrl: "https://placehold.co/400x400/e8d5c4/7e013f?text=Gold+Ring",
    slug:"gold-chain",
    discount: "20% Off",
    title: "Enticing Petite Drop Earrings",
    price: "58,298",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/f5e9e2/7e013f?text=Diamond+Necklace",
    slug:"gold-chain",
    discount: "15% Off",
    title: "Elegant Diamond Necklace Set",
    price: "1,25,500",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/ffd43f/7e013f?text=Gold+Bangles",
    slug:"gold-chain",
    discount: "25% Off",
    title: "Traditional Gold Bangles",
    price: "89,999",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/e8d5c4/7e013f?text=Pearl+Earrings",
    slug:"gold-chain",
    discount: "10% Off",
    title: "Pearl Drop Earrings Collection",
    price: "42,750",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/f5e9e2/7e013f?text=Pendant+Set",
    slug:"gold-chain",
    discount: "30% Off",
    title: "Designer Pendant with Chain",
    price: "67,890",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/ffd43f/7e013f?text=Bracelet",
    slug:"gold-chain",
    discount: "18% Off",
    title: "Delicate Diamond Bracelet",
    price: "95,600",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/e8d5c4/7e013f?text=Anklet",
    slug:"gold-chain",
    discount: "22% Off",
    title: "Traditional Gold Anklet Pair",
    price: "38,450",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/f5e9e2/7e013f?text=Nose+Pin",
    slug:"gold-chain",
    discount: "12% Off",
    title: "Elegant Diamond Nose Pin",
    price: "15,890",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/ffd43f/7e013f?text=Chain",
    slug:"gold-chain",
    discount: "20% Off",
    title: "Classic Gold Chain 22K",
    price: "78,250",
    currency: "Rs."
  },
  {
    // imageUrl: "https://placehold.co/400x400/e8d5c4/7e013f?text=Ring+Set",
    slug:"gold-chain",
    discount: "28% Off",
    title: "Bridal Ring Set with Diamonds",
    price: "1,45,000",
    currency: "Rs."
  }
];
const RelatedProducts = ({ count = 4 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(count);

  // Dynamically set items per view based on window width
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1); // Mobile: 1 product
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet: 2 products
      } else {
        setItemsPerView(count); // Desktop: default count
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, [count]);

  const maxIndex = Math.max(0, products.length - itemsPerView);

  const handlePrev = () => setCurrentIndex(prev => Math.max(0, prev - 1));
  const handleNext = () => setCurrentIndex(prev => Math.min(maxIndex, prev + 1));

  return (
    <section className="bg-[#fffbf9]">
      <div className="container max-w-7xl mx-auto px-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-8">
          <h2 className="text-xl md:text-4xl font-bold text-[#7e013f]">Related Products</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="bg-white border-2 border-[#ffd43f] rounded-full p-2 hover:bg-[#ffd43f] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6 text-[#7e013f]" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="bg-white border-2 border-[#ffd43f] rounded-full p-2 hover:bg-[#ffd43f] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6 text-[#7e013f]" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
          >
            {products.map((product, index) => (
              <div
                key={index}
                className="w-full"
                style={{ minWidth: `calc(${100 / itemsPerView}% - 1.5rem)` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        {/* <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentIndex === index ? 'bg-[#7e013f] w-8' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default RelatedProducts;
