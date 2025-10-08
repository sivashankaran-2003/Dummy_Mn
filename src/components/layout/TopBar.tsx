'use client'
import React from 'react';
import { priceData } from "@/data/price";

const TopBar = () => {
  return (
    <div className="bg-[#7e013f] text-white text-sm py-2">
      {/* Mobile: Sliding Animation */}
      <div className="lg:hidden overflow-hidden relative">
        <div className="flex animate-scroll gap-6 whitespace-nowrap">
          {priceData.map((item, index) => (
            <span key={index} className="whitespace-nowrap">
              <span className='font-medium'>{item.name}</span>: <span className="text-xs font-light text-[#ffd43f]">Rs {item.price}</span>
            </span>
          ))}
          {/* Duplicate for smooth infinite scroll */}
          {priceData.map((item, index) => (
            <span key={`dup-${index}`} className="whitespace-nowrap">
              <span className='font-medium'>{item.name}</span>: <span className="text-xs font-light text-[#ffd43f]">Rs {item.price}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Desktop: Static Centered Display */}
      <div className="hidden lg:flex justify-center items-center gap-8 px-4">
        {priceData.map((item, index) => (
          <span key={index} className="whitespace-nowrap">
            <span className='font-medium'>{item.name}</span>: <span className="text-xs font-light text-[#ffd43f]">Rs {item.price}</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: inline-flex;
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TopBar;