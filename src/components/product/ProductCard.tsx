"use client";
import { useRouter } from "next/navigation";
import React from "react";

interface Product {
  //   imageUrl: string;
  title: string;
  slug: string;
  discount?: string;
  price?: string;
  currency?: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/product/${product.slug}`);
  };
  return (
    <div
      className="w-full sm:w-60 rounded-lg overflow-hidden font-serif text-[#7e013f] cursor-pointer"
      onClick={handleClick}
    >
      {/* Product Image Container */}
      <div className="relative bg-[#FDF8F2]  border-2 border-amberCustom rounded-2xl overflow-hidden">
        <div className="w-full h-48 sm:h-56 overflow-hidden rounded-md relative">
          <img
            src="https://placehold.co/400x400/"
            alt={product.title}
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {/* Discount Badge */}
        {product.discount && (
          <div
            className="absolute top-3 left-3  bg-gradient-to-r from-[#e9b87f] via-[#f5d390] to-[#e9b87f] text-white text-xs px-3 py-0.5 rounded-full font-semibold shadow-md border border-yellow-200"
          >
            {product.discount}
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-2 pt-4 ">
        <h3 className="text-base mb-1 leading-tight">{product.title}</h3>
        <p className="text-lg font-bold font-barlow">
          {product.currency} {product.price}/-
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
