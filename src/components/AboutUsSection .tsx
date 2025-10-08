"use client";

import React from "react";
import Image from "next/image";

const AboutUsSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* CHANGE: Changed lg:grid-cols-2 to lg:grid-cols-3 for a 2/3 and 1/3 split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 sm:gap-15">
        {/* === LEFT SIDE: Images and Content (Now taking up 2/3 width on large screens) === */}
        <div className=" col-span-2 flex flex-col gap-5 ">
          {/* Top Left Image */}
          <div className="grid md:grid-cols-2 gap-5 sm:gap-10">
            <div className="overflow-hidden border-2 border-amberCustom">
              <Image
                src="/jewelry-hand.jpg"
                alt="Hand modeling rings and bracelets"
                width={200}
                height={50}
                className=" object-cover"
              />
            </div>
            {/* Top Right Content */}
            <div className="flex flex-col space-y-2 ">
              <h2 className="text-lg lg:text-2xl font-serif font-bold leading-tight text-rose-700">
                Find something new in
                <br />
                every <span className="italic">MN Collection</span>
              </h2>
              <p className="text-gray-800 text-base leading-relaxed">
                We are passionate about modern & stylish jewelry.
              </p>
              <p className="text-gray-800 text-base leading-relaxed ">
                We specialize in offering a curated selection of modern stylish
                jewelry that reflects elegance.
              </p>
              <button className="w-fit px-10 py-3 bg-secondary hover:bg-rose-900 text-white text-sm rounded-lg transition-colors shadow-md">
                About US
              </button>
            </div>
          </div>

          {/* Bottom Stats Section */}
          <div className="">
            <div className=" ">
              <div className="grid grid-cols-2 gap-8">
                <div className="border-t-2 border-b-2 py-3 border-amberCustom">
                  <h3 className="text-5xl font-serif font-bold text-rose-700">
                    10k+
                  </h3>
                  <p className="text-gray-800 text-sm mt-2">
                    Over 1,000 Unique Jewelry Pieces
                  </p>
                </div>
                <div className="border-t-2 border-b-2 py-3 border-amberCustom">
                  <h3 className="text-5xl font-serif font-bold text-rose-700">
                    40+
                  </h3>
                  <p className="text-gray-800 text-sm mt-2">
                    40+ Talented Artisans & Designers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === RIGHT SIDE: Image (Now taking up 1/3 width on large screens) === */}
        <div className=" overflow-hidden border-2 border-amberCustom lg:col-span-1">
          <Image
            src="/jewelry-model.jpg"
            alt="Model wearing layered necklaces"
            width={100}
            height={100}
            className=" object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
