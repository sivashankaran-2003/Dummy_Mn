"use client";

import React, { useState } from "react";
import { Play, X } from "lucide-react";

const JewelleryVideoHero = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full  ">
      {/* === 1. Decorative Heading Section === */}
      <div className="px-4 mb-12 text-center">
        <div className="flex items-center justify-center space-x-4">
          <hr className="w-8 border-t-2 border-amber-400" />
          <span className="text-amber-500 text-xl leading-none">✨</span>
          <h2 className="text-xl sm:text-2xl font-serif text-rose-800 font-medium tracking-wide">
            Celebrating your milestones with timeless jewellery you can trust.
          </h2>
          <span className="text-amber-500 text-xl leading-none">✨</span>
          <hr className="w-8 border-t-2 border-amber-400" />
        </div>
      </div>

      {/* === 2. Video Section === */}
      <div className="relative w-full h-[20rem] sm:h-[40rem] lg:h-[45rem] overflow-hidden">
        {!isPlaying ? (
          <>
            {/* Thumbnail / Background */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/videoThumbNail.png')", // thumbnail image
              }}
            />

            {/* Play Button */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center z-20"
              aria-label="Play video"
            >
              <div className="w-24 h-24 bg-rose-800/80 hover:bg-rose-800 transition-all duration-300 
                              rounded-full flex items-center justify-center shadow-2xl hover:scale-105">
                <Play className="w-10 h-10 text-white fill-current ml-1" />
              </div>
            </button>
          </>
        ) : (
          <>
            {/* Video Player */}
            <video
              src="/testing2.mp4"
              autoPlay
              loop
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Close Button */}
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute top-6 right-6 bg-rose-800/80 hover:bg-rose-800 text-white p-3 rounded-full shadow-lg z-30"
            >
              <X className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default JewelleryVideoHero;
