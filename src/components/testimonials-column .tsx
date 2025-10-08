"use client";
import React from "react";
import { motion } from "framer-motion";

export const TestimonialsColumn = (props: {
  className?: string;
  duration?: number;
  testimonials?: {
    text: string;
    image: string;
    name: string;
    role: string;
  }[];
}) => {
  return (
    <div className={`overflow-hidden ${props.className || ""}`}>
      <motion.div
        animate={{
          translateX: "-50% ", // 👈 moves horizontally instead of vertically
        }}
        transition={{
          duration: props.duration || 20,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
          {props.testimonials?.map(({ text, image, name, role }, i) => (
                <div
                  className="p-6 rounded-2xl border shadow-md min-w-[340px] w-full bg-white text-black"
                  key={i}
                >
                  <div className="flex items-start gap-3 mb-3">
                      <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-white font-semibold text-xl">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col flex-1">
                      <div className="font-medium text-base">{name}</div>
                      <div className="text-sm text-gray-500">{role}</div>
                    </div>
                    <img
                      src="/google.png"
                      alt="Google"
                      className="h-6 w-auto"
                    />
                  </div>
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, starIndex) => (
                      <svg
                        key={starIndex}
                        className="w-4 h-4 fill-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <div className="text-sm text-gray-700 leading-relaxed">{text}</div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
