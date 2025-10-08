// "use client";

// import React, { useRef, useEffect } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import Image from 'next/image';

// // Register GSAP plugin
// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger);
// }

// // --- DUMMY DATA ---
// const topImages = [
//   '/ring-close.jpg',
//   '/bracelet-layered.jpg',
//   '/earrings-model.jpg',
//   '/necklace-pendant.jpg',
//   '/jewelry-hand.jpg',
//   '/ring-close.jpg',
// ];

// const bottomImages = [
//   '/watch-style.jpg',
//   '/minimal-necklace.jpg',
//   '/gold-chain.jpg',
//   '/pearl-earrings.jpg',
//   '/chunky-ring.jpg',
//   '/watch-style.jpg',
// ];

// const ScrollAnimatedSection = () => {
//   const topArrayRef = useRef(null);
//   const bottomArrayRef = useRef(null);
//   const sectionRef = useRef(null);
//   const titleRef = useRef(null);
//   const subtitleRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Animate top row - scroll right
//       gsap.to(topArrayRef.current, {
//         x: 400,
//         ease: 'none',
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top bottom',
//           end: 'bottom top',
//           scrub: 1,
//         },
//       });

//       // Animate bottom row - scroll left
//       gsap.to(bottomArrayRef.current, {
//         x: -400,
//         ease: 'none',
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top bottom',
//           end: 'bottom top',
//           scrub: 1,
//         },
//       });

//       // Animate title with fade and scale
//       gsap.from(titleRef.current, {
//         opacity: 0,
//         scale: 0.9,
//         y: 50,
//         duration: 1,
//         ease: 'power3.out',
//         scrollTrigger: {
//           trigger: titleRef.current,
//           start: 'top 80%',
//           end: 'top 50%',
//           toggleActions: 'play none none reverse',
//         },
//       });

//       // Animate subtitle
//       gsap.from(subtitleRef.current, {
//         opacity: 0,
//         y: 30,
//         duration: 1,
//         delay: 0.3,
//         ease: 'power3.out',
//         scrollTrigger: {
//           trigger: subtitleRef.current,
//           start: 'top 80%',
//           toggleActions: 'play none none reverse',
//         },
//       });

//       // Animate individual images in top row
//       gsap.from(topArrayRef.current?.children || [], {
//         opacity: 0,
//         y: -50,
//         rotation: 10,
//         stagger: 0.1,
//         duration: 1,
//         ease: 'power3.out',
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top 70%',
//           toggleActions: 'play none none reverse',
//         },
//       });

//       // Animate individual images in bottom row
//       gsap.from(bottomArrayRef.current?.children || [], {
//         opacity: 0,
//         y: 50,
//         rotation: -10,
//         stagger: 0.1,
//         duration: 1,
//         ease: 'power3.out',
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: 'top 100%',
//           toggleActions: 'play none none reverse',
//         },
//       });
//     });

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 to-white py-24"
//     >
//       {/* Top Image Array */}
//       <div
//         ref={topArrayRef}
//         className="flex space-x-6 mb-12 -translate-x-32"
//       >
//         {topImages.map((src, index) => (
//           <div
//             key={`top-${index}`}
//             className="flex-shrink-0 w-72 h-56 rounded-2xl shadow-2xl overflow-hidden hover:shadow-rose-200 transition-shadow duration-300"
//             style={{
//               transform: `rotate(${(index % 2 === 0 ? 2 : -2)}deg)`,
//             }}
//           >
//             <div className="relative w-full h-full group">
//               <Image
//                 src={src}
//                 alt={`Jewelry ${index + 1}`}
//              fill
//                 className="object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Center Text Block */}
//       <div className="relative z-10 max-w-5xl mx-auto px-4 text-center my-10">
//         <h2
//           ref={titleRef}
//           className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-rose-800 tracking-tight leading-tight"
//         >
//           Crafting the Future of<br />
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500 italic">
//             Timeless Elegance
//           </span>
//         </h2>
//         <p
//           ref={subtitleRef}
//           className="mt-8 text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
//         >
//           Every piece is a story. Discover our artisan-crafted collections and experience jewelry reimagined.
//         </p>
//       </div>

//       {/* Bottom Image Array */}
//       <div
//         ref={bottomArrayRef}
//         className="flex space-x-6 justify-end translate-x-32"
//       >
//         {bottomImages.map((src, index) => (
//           <div
//             key={`bottom-${index}`}
//             className="flex-shrink-0 w-72 h-56 rounded-2xl shadow-2xl overflow-hidden hover:shadow-amber-200 transition-shadow duration-300"
//             style={{
//               transform: `rotate(${(index % 2 === 0 ? -2 : 2)}deg)`,
//             }}
//           >
//             <div className="relative w-full h-full group">
//               <Image
//                 src={src}
//                 alt={`Jewelry ${index + 7}`}
//                 fill
//                 className="object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ScrollAnimatedSection;

"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const images = [
  "/slider2.png",
  "/slider1.png",
  "/slider1.png",
  "/slider2.png",
  "/slider2.png",
  "/slider1.png",
  "/slider1.png",
  "/slider2.png",
];

const ScrollAnimatedSection = () => {
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate top images (even indices)
      gsap.to(topRef.current, {
        x: 300,
        ease: "none",
        scrollTrigger: {
          trigger: topRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Animate bottom images (odd indices)
      gsap.to(bottomRef.current, {
        x: -300,
        ease: "none",
        scrollTrigger: {
          trigger: bottomRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Animate individual images
      [topRef, bottomRef].forEach((rowRef) => {
        gsap.from(rowRef.current?.children || [], {
          opacity: 0,
          y: (i) => (rowRef === topRef ? -50 : 50),
          rotation: (i) => Math.random() * 20 - 10,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // Filter images for top and bottom
  const topImages = images.filter((_, i) => i % 2 === 0);
  const bottomImages = images.filter((_, i) => i % 2 !== 0);

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-rose-50 py-24">
      {/* Top Floating Images */}
      <div ref={topRef} className="absolute top-20 left-0 flex space-x-38">
        {topImages.map((src, index) => (
          <div
            key={`top-${index}`}
            className="w-64 h-48 rounded-2xl shadow-2xl overflow-hidden hover:shadow-rose-300 transition-shadow duration-300 relative group"
            style={{
              transform: `rotate(${Math.random() * 20 - 10}deg)`,
            }}
          >
            <Image
              src={src}
              alt={`Top ${index}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
      <div className=" z-10 max-w-5xl mx-auto px-4 text-center my-70">
        <h2
          className="text-5xl sm:text-6xl lg:text-8xl font-serif font-bold text-rose-800 tracking-tight leading-tight"
        >
          Our Customized Work
          {/* <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500 italic">
            Timeless Elegance
          </span> */}
        </h2>
        {/* <p
          className="mt-8 text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
        >
          Every piece is a story. Discover our artisan-crafted collections and experience jewelry reimagined.
        </p> */}
      </div>

      {/* Bottom Floating Images */}
      <div
        ref={bottomRef}
        className="absolute bottom-20 right-0 flex space-x-48"
      >
        {bottomImages.map((src, index) => (
          <div
            key={`bottom-${index}`}
            className="w-64 h-48 rounded-2xl shadow-2xl overflow-hidden hover:shadow-amber-300 transition-shadow duration-300 relative group"
            style={{
              transform: `rotate(${Math.random() * 20 - 10}deg)`,
            }}
          >
            <Image
              src={src}
              alt={`Bottom ${index}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScrollAnimatedSection;
