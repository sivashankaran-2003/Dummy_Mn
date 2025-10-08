"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// The product array remains the same
const products = [
  { name: "Fingers Rings", img: "/placeHolder.png" },
  { name: "Mix & Match Sets", img: "/products/set1.jpg" },
  { name: "Earrings to Rejoice", img: "/products/earrings1.jpg" },
  { name: "Gifts under 30K", img: "/products/gift1.jpg" },
  { name: "New Arrivals", img: "/placeHolder.png" }, // New product
  { name: "Classic Studs", img: "/products/earrings2.jpg" }, // New product
  { name: "Diamond Pendants", img: "/products/pendant1.jpg" }, // New product
];

// --- Custom Arrow Components: Matched to Image UI ---
const NextArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
     
      className="absolute right-[-28px] top-1/2 -translate-y-1/2 z-10 bg-transparent text-rose-800 rounded-full p-1 transition-all duration-200"
      aria-label="Next slide"
    >
      <div className="w-6 h-6 rounded-full flex items-center justify-center border border-secondary bg-secondary text-white ">
        <ChevronRight className="w-4 h-4" />
      </div>
    </button>
  );
};

const PrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      
      className="absolute left-[-28px] top-1/2 -translate-y-1/2 z-10 bg-transparent text-rose-800 rounded-full p-1 transition-all duration-200"
      aria-label="Previous slide"
    >
      <div className="w-6 h-6 rounded-full flex items-center justify-center border border-secondary bg-secondary text-white">
        <ChevronLeft className="w-4 h-4" />
      </div>
    </button>
  );
};

const GiftedWithHeartCarousel = () => {
  const settings = {
    dots: false,
    infinite: products.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, infinite: products.length > 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, infinite: products.length > 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, infinite: products.length > 1 },
      },
    ],
  };

  return (
    <div className="bg-[#fcf5ea] border-2 border-amberCustom rounded-2xl py-8 px-4 flex flex-col md:flex-row items-center md:items-stretch gap-4 md:gap-6 max-w-7xl mx-auto">
      {/* Left Image & Title */}
      <div className="flex flex-col items-center justify-center min-w-[150px] md:min-w-[200px] flex-shrink-0 p-2">
        <h2 className="text-2xl font-semibold text-rose-700 mt-0 text-center order-2 md:order-1">
          Gifted with Heart
        </h2>
        <Image
          src="/gift-heart.png" 
          alt="Gifted with Heart"
          width={150}
          height={150}
          className="object-contain order-1 md:order-2"
        />
      </div>
      
      {/* Right Carousel: Added horizontal padding (px-4) to make space for the arrows */}
      <div className="flex-1 relative w-full overflow-hidden md:w-auto px-6"> 
        <Slider {...settings}>
          {products.map((product, index) => (
            <div key={index} className="px-2">
              <div className="bg-secondary h-56 rounded-lg flex items-center justify-center">
                <Image
                  src={product.img}
                  alt={product.name}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
              <p className="text-center mt-2 text-rose-700 font-medium">
                {product.name}
              </p>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default GiftedWithHeartCarousel;