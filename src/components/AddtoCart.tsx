"use client";
import { Heart, Minus, Plus, Share2, ShoppingCart } from "lucide-react";
import React, { useState } from "react";

const AddToCart = () => {
  const [isInCart, setIsInCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const brandColor = "text-secondary";
  const accentColor = "bg-[#7e013f]";
  const borderColor = "border-[#e9b87f]";

  const handleAddToCart = () => setIsInCart(true);
  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => quantity > 1 && setQuantity((prev) => prev - 1);

  return (
    <>
      {/* 💻 Desktop & Tablet View */}
      <div className="hidden sm:flex items-center gap-4 mb-8">
        {isInCart && (
          <div className={`flex items-center border ${borderColor} rounded-md text-xl`}>
            <button
              onClick={handleDecrement}
              className={`p-2 border-r ${borderColor} hover:bg-gray-100 transition`}
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="px-4 font-semibold">{quantity}</span>
            <button
              onClick={handleIncrement}
              className={`p-2 border-l ${borderColor} hover:bg-gray-100 transition`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        )}

        <button
          onClick={handleAddToCart}
          className={`flex items-center justify-center flex-1 py-2 px-6 rounded-lg ${accentColor} text-white text-lg font-semibold shadow-md hover:bg-[#a02061] transition ${
            isInCart ? "opacity-90" : ""
          }`}
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          {isInCart ? "Added to Cart" : "Add to Cart"}
        </button>

        <button
          className={`p-2 border ${borderColor} rounded-lg ${brandColor} hover:bg-red-50 transition`}
        >
          <Heart className="w-4 h-4" />
        </button>

        <button
          className={`p-2 border ${borderColor} rounded-lg ${brandColor} hover:bg-gray-50 transition`}
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* 📱 Mobile Sticky Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md p-2 z-50">
        <div className="flex items-center justify-between gap-2">
          {isInCart && (
            <div className={`flex items-center border ${borderColor} rounded-md text-sm`}>
              <button
                onClick={handleDecrement}
                className={`px-2 py-1 border-r ${borderColor} hover:bg-gray-100 transition`}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-2 font-semibold">{quantity}</span>
              <button
                onClick={handleIncrement}
                className={`px-2 py-1 border-l ${borderColor} hover:bg-gray-100 transition`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center flex-1 py-1 rounded-md ${accentColor} text-white text-base font-semibold hover:bg-[#a02061] transition`}
          >
            <ShoppingCart className="w-5 h-5 mr-1" />
            {isInCart ? "Added" : "Add to Cart"}
          </button>

          <button
            className={`p-2 border ${borderColor} rounded-md ${brandColor} hover:bg-red-50 transition`}
          >
            <Heart className="w-4 h-4" />
          </button>

          <button
            className={`p-2 border ${borderColor} rounded-md ${brandColor} hover:bg-gray-50 transition`}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};

export default AddToCart;
