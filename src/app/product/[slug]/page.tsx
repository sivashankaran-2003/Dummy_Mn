import ProductDetailsTabs from "@/components/product/ProductDetailsTabs";
import ProductImageGallery from "@/components/product/ProductImageGallery";
import ProductInfo from "@/components/product/ProductInfo";
import React from "react";
import RelatedProducts from "../../../components/RelatedProducts";
import Image from "next/image";
import PromoSection from "@/components/product/PromoSection";

const Page = () => {
  return (
    <>
      <div className="max-w-[1320px] mx-auto py-6 px-4 sm:px-6 lg:px-20 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <ProductImageGallery />
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2">
            <ProductInfo />
          </div>
        </div>

        <div className="w-full">
          <ProductDetailsTabs />
        </div>

        <PromoSection />
        <RelatedProducts count={4} />
      </div>

      {/* Full-width banner outside container */}
      <div className="w-full bg-[#fffbf9] flex justify-center">
        <div className="w-full max-w-[1920px]">
          <Image
            src="/Subhiksham_Banner.png"
            alt="Subhiksham Banner"
            width={1920}
            height={400}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default Page;
