// "use client";
// import React, { useState, useRef } from "react";
// import Zoom from "react-medium-image-zoom";
// import "react-medium-image-zoom/dist/styles.css";

// const ProductImageGallery = () => {
//   const thumbnails = [
//     { type: "image", src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop" },
//     { type: "video", src: "/testing.mp4" },
//     { type: "image", src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop" },
//     { type: "image", src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop" },
//     { type: "image", src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop" },
//     { type: "image", src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop" },
//   ];

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [showMagnifier, setShowMagnifier] = useState(false);
//   const [magnifierPos, setMagnifierPos] = useState({ x: 0, y: 0 });
//   const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
//   const imgRef = useRef(null);

//   const activeMedia = thumbnails[activeIndex];

//   const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
//     const elem = e.currentTarget;
//     const { width, height } = elem.getBoundingClientRect();
//     setImgSize({ width, height });
//     setShowMagnifier(true);
//   };

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
//     const elem = e.currentTarget;
//     const { top, left } = elem.getBoundingClientRect();
//     const x = e.pageX - left - window.pageXOffset;
//     const y = e.pageY - top - window.pageYOffset;
//     setMagnifierPos({ x, y });
//   };

//   const handleMouseLeave = () => {
//     setShowMagnifier(false);
//   };

//   return (
//     <div className="w-full max-w-xl mx-auto">
//       {/* 🔹 Main Display Area */}
//       <div className="bg-[#FDF8F2] p-2 border-2 border-[#e9b87f] rounded-2xl shadow-lg overflow-hidden">
//         <div className="relative w-full h-96 flex items-center justify-center rounded-lg overflow-hidden">
//           {activeMedia.type === "image" ? (
//             <div
//               className="relative w-full h-full"
//               onMouseEnter={handleMouseEnter}
//               onMouseMove={handleMouseMove}
//               onMouseLeave={handleMouseLeave}
//               ref={imgRef}
//             >
//               <img
//                 src={activeMedia.src}
//                 alt={`Product Image ${activeIndex + 1}`}
//                 className="w-full h-full object-cover rounded-md"
//               />
              
//               {showMagnifier && (
//                 <div
//                   style={{
//                     position: "absolute",
//                     pointerEvents: "none",
//                     height: "250px",
//                     width: "250px",
//                     top: `${magnifierPos.y - 75}px`,
//                     left: `${magnifierPos.x - 75}px`,
//                     opacity: "1",
//                     border: "3px solid ",
//                      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
//                     backgroundColor: "white",
//                     backgroundImage: `url('${activeMedia.src}')`,
//                     backgroundRepeat: "no-repeat",
//                     backgroundSize: `${imgSize.width * 2.5}px ${imgSize.height * 2.5}px`,
//                     backgroundPositionX: `${-magnifierPos.x * 2.5 + 75}px`,
//                     backgroundPositionY: `${-magnifierPos.y * 2.5 + 75}px`,
//                   }}
//                 />
//               )}
//             </div>
//           ) : (
//             <video
//               src={activeMedia.src}
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="w-full h-full object-cover rounded-md"
//             />
//           )}
//         </div>
//       </div>

//       {/* 🔹 Thumbnails */}
//       <div className="flex justify-between gap-1 sm:gap-3 mt-4">
//         {thumbnails.map((item, index) => (
//           <button
//             key={index}
//             onClick={() => setActiveIndex(index)}
//             className={`relative w-1/4 h-24 p-1 rounded-lg border transition-all duration-300 
//               ${
//                 activeIndex === index
//                   ? "border-2 border-[#7e013f]"
//                   : "border border-[#e9b87f] hover:border-[#7e013f]/50"
//               } bg-[#FDF8F2] overflow-hidden`}
//           >
//             {item.type === "image" ? (
//               <img
//                 src={item.src}
//                 alt={`Thumbnail ${index + 1}`}
//                 className="w-full h-full object-cover rounded-md"
//               />
//             ) : (
//               <video
//                 src={item.src}
//                 muted
//                 loop
//                 playsInline
//                 autoPlay
//                 className="w-full h-full object-cover rounded-md"
//               />
//             )}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductImageGallery;

"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

const ProductImageGallery = () => {
  const thumbnails = [
    { type: "image", src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop" },
    { type: "video", src: "/testing.mp4" },
    { type: "image", src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop" },
    { type: "image", src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop" },
    { type: "image", src: "https://images.unsplash.com/photo-1618354691567-2f8a7ff1b9f5?w=800&h=800&fit=crop" },
    { type: "image", src: "https://images.unsplash.com/photo-1585238341986-4a8a98e5e2c5?w=800&h=800&fit=crop" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPos, setMagnifierPos] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
  const imgRef = useRef<HTMLDivElement | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    containScroll: "trimSnaps",
    dragFree: true,
    align: "start",
  });

  const activeMedia = thumbnails[activeIndex];

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const elem = e.currentTarget;
    const { width, height } = elem.getBoundingClientRect();
    setImgSize({ width, height });
    setShowMagnifier(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const elem = e.currentTarget;
    const { top, left } = elem.getBoundingClientRect();
    const x = e.pageX - left - window.pageXOffset;
    const y = e.pageY - top - window.pageYOffset;
    setMagnifierPos({ x, y });
  };

  const handleMouseLeave = () => setShowMagnifier(false);

  // Pagination dots logic
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* 🔹 Main Display Area */}
      <div className="bg-[#FDF8F2] p-2 border-2 border-[#e9b87f] rounded-2xl shadow-lg overflow-hidden">
        <div className="relative w-full h-96 flex items-center justify-center rounded-lg overflow-hidden">
          {activeMedia.type === "image" ? (
            <div
              className="relative w-full h-full"
              onMouseEnter={handleMouseEnter}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              ref={imgRef}
            >
              <img
                src={activeMedia.src}
                alt={`Product Image ${activeIndex + 1}`}
                className="w-full h-full object-cover rounded-md"
              />

              {showMagnifier && (
                <div
                  style={{
                    position: "absolute",
                    pointerEvents: "none",
                    height: "250px",
                    width: "250px",
                    top: `${magnifierPos.y - 125}px`,
                    left: `${magnifierPos.x - 125}px`,
                    border: "2px solid rgba(0,0,0,0.15)",
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
                    backgroundColor: "white",
                    backgroundImage: `url('${activeMedia.src}')`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: `${imgSize.width * 2.5}px ${imgSize.height * 2.5}px`,
                    backgroundPositionX: `${-magnifierPos.x * 2.5 + 125}px`,
                    backgroundPositionY: `${-magnifierPos.y * 2.5 + 125}px`,
                    zIndex: 50,
                  }}
                />
              )}
            </div>
          ) : (
            <video
              src={activeMedia.src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover rounded-md"
            />
          )}
        </div>
      </div>

      {/* 🔹 Thumbnail Slider */}
      <div className="relative mt-4">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-2">
            {thumbnails.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`flex-[0_0_25%] sm:flex-[0_0_20%] relative h-24 rounded-lg border transition-all duration-300 ${
                  activeIndex === index
                    ? "border-2 border-[#7e013f]"
                    : "border border-[#e9b87f] hover:border-[#7e013f]/50"
                } bg-[#FDF8F2] overflow-hidden`}
              >
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover rounded-md"
                  />
                ) : (
                  <video
                    src={item.src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="w-full h-full object-cover rounded-md"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 🔸 Pagination Dots */}
        <div className="flex justify-center mt-3 gap-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi && emblaApi.scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === selectedIndex
                  ? "bg-[#7e013f]"
                  : "bg-[#e9b87f] opacity-60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductImageGallery;
