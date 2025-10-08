"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const videos = [
  {
    id: 1,
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    src: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 3,
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 4,
    src: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 5,
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

export default function VideoCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((prev) => (prev - 1 + videos.length) % videos.length);
  const next = () => setStartIndex((prev) => (prev + 1) % videos.length);

  const positions = [
    { width: 160, height: 280 },
    { width: 200, height: 340 },
    { width: 340, height: 440 },
    { width: 200, height: 340 },
    { width: 160, height: 280 },
  ];

  const getVideoIndex = (i: number) => (startIndex + i) % videos.length;

  return (
    <section className="flex flex-col items-center justify-center py-20">
      <h2 className="text-5xl font-serif mb-2 text-center text-[#8a004f]">
        Watch It Dazzle, Click to Own!
      </h2>

      <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-7xl h-full flex items-center justify-center gap-6">
          {positions.map((pos, i) => {
            const video = videos[getVideoIndex(i)];
            const isCenter = i === 2;
            return (
              <div
                key={video.id}
                style={{
                  width: pos.width,
                  height: pos.height,
                }}
                className="relative bg-[#8a004f] rounded-3xl overflow-hidden cursor-pointer flex-shrink-0"
              >
                <video
                  src={video.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />

                {isCenter && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-20 h-20 rounded-full flex items-center justify-center cursor-pointer"
                    ></motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center  gap-6">
        <motion.button
          onClick={prev}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 border-2 border-secondary rounded-full hover:bg-secondary hover:text-white transition-colors text-secondary"
        >
          <ChevronLeft size={24} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-secondary text-white rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-shadow font-medium"
        >
          Watch More
        </motion.button>

        <motion.button
          onClick={next}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 border-2 border-secondary rounded-full hover:bg-secondary hover:text-white transition-colors text-secondary"
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>
    </section>
  );
}
