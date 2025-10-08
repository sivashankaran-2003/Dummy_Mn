"use client";
import React, { useState } from "react";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";
import { Minus, Plus, ShoppingCart, Heart, Share2, Star } from "lucide-react";
import SpecBox from "./SpecBox";
import AddtoCart from "../AddtoCart";

const ProductInfo = () => {
  const [isInCart, setIsInCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Define the style classes based on the image
  const brandColor = "text-secondary";
  const accentColor = "bg-[#7e013f]";
  const lightBg = "bg-[#FDF8F2]";
  const borderColor = "border-[#e9b87f]";
  const textGray = "text-gray-700";
  const oldPriceColor = "text-gray-500";

  // Component for the specification boxes

  const handleAddToCart = () => {
    setIsInCart(true);
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div className={`max-w-xl mx-auto lg:p-4 font-serif ${brandColor}`}>
      {/* 1. Header and Rating */}
      <p className={`text-sm tracking-widest ${textGray}`}>
        Earrings Collection
      </p>
      <div className="flex items-end gap-2 mb-2 mt-1">
        <h1 className="text-4xl font-normal">Genz Earrings</h1>
        {/* 'In Stock' Badge */}
        <span className="text-[8px] border border-green-500 text-green-700 px-1 rounded-sm">
          In Stock
        </span>
      </div>

      {/* Rating Row */}
      <div className="flex items-center mb-4">
        <div className="flex text-amber-500 mr-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4" fill="currentColor" />
          ))}
        </div>
        <span className={`${textGray} text-sm`}>4.8 (12 Review)</span>
      </div>

      {/* 2. Price Information */}
      <div className="flex items-end mb-4">
        <p className={`text-3xl font-normal ${brandColor} mr-3`}>₹58,346</p>
        <p className={`text-base line-through ${oldPriceColor}`}>₹63,346</p>
      </div>
      <div className="mb-6">
        <span className={`text-xs ${textGray}`}>
          MRP inclusive of all taxes
        </span>
        <a
          href="#"
          className={`text-sm underline ${brandColor} ml-2 font-medium`}
        >
          View Details
        </a>
      </div>

      {/* 3. Specifications */}
      <SpecBox />

      {/* 4. Description */}
      <p className={`mb-8 text-sm leading-relaxed ${textGray}`}>
        Bold hoops, sleek studs, and playful drops, designed for the ones who
        slay every vibe check. These earrings aren't just accessories, they're a
        whole mood!
      </p>

      {/* 5. Quantity and Add to Cart/Wishlist */}
          <AddtoCart />

      {/* 6. Footer Information (Code, Tags, Share) */}
      <div className={`pt-4 border-t ${borderColor}`}>
        <p className={`text-sm ${textGray} mb-2`}>
          Code: <span className={`${brandColor} font-semibold`}>MNE075</span>
        </p>
        <p className={`text-sm ${textGray} mb-3`}>
          Tags:
          <span
            className={`underline ${brandColor} ml-1 font-medium cursor-pointer hover:no-underline`}
          >
            Cute Earrings,
          </span>
          <span
            className={`underline ${brandColor} font-medium cursor-pointer hover:no-underline`}
          >
            Unique
          </span>
        </p>

        {/* Share Icons */}
        <div className="flex items-center gap-3">
          <span className={`text-sm ${textGray}`}>Share:</span>
          <div
            className={`w-6 h-6 rounded-full ${accentColor} text-white flex items-center justify-center cursor-pointer hover:opacity-60 transition`}
          >
            <Facebook className="w-3 h-3" />
          </div>
          <div
            className={`w-6 h-6 rounded-full ${accentColor} text-white flex items-center justify-center cursor-pointer hover:opacity-80 transition`}
          >
            <Twitter className="w-3 h-3" />
          </div>
          <div
            className={`w-6 h-6 rounded-full ${accentColor} text-white flex items-center justify-center cursor-pointer hover:opacity-60 transition`}
          >
            <Linkedin className="w-3 h-3" />
          </div>
          <div
            className={`w-6 h-6 rounded-full ${accentColor} text-white flex items-center justify-center cursor-pointer hover:opacity-80 transition`}
          >
            <Instagram className="w-3 h-3" />
          </div>
          <div
            className={`w-6 h-6 rounded-full ${accentColor} text-white flex items-center justify-center cursor-pointer hover:opacity-80 transition`}
          >
            <Youtube className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
