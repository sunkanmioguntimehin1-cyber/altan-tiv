"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import banner1 from "@/assets/images/Banner01.png";
import banner2 from "@/assets/images/Banner02.png";
import banner3 from "@/assets/images/Banner03.png";
import banner4 from "@/assets/images/Banner04.png";

const slides = [
  { id: 1, image: banner1 },
  { id: 2, image: banner2 },
  { id: 3, image: banner3 },
  { id: 4, image: banner4 },
];

const BannerSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () =>
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const goToNext = () =>
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative w-full 
      h-[180px]        /* Mobile */
      sm:h-[220px]     /* Small screens */
      md:h-[280px]     /* Tablets */
      lg:h-[300px]     /* Desktop */
      xl:h-[350px]     /* Larger screens */
      overflow-hidden rounded-lg bg-red-400"
    >
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative">
            <Image
              src={slide.image}
              alt={`Banner ${slide.id}`}
              fill
              priority={slide.id === 1}
              // className="object-contain md:object-cover"
              /* object-contain keeps image smaller on mobile */
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 transition"
      >
        <ChevronLeft className="text-white w-6 h-6 sm:w-8 sm:h-8" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 transition"
      >
        <ChevronRight className="text-white w-6 h-6 sm:w-8 sm:h-8" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`rounded-full transition-all ${
              index === currentIndex
                ? "w-8 sm:w-10 h-2 bg-white"
                : "w-2.5 h-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;


// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// import banner1 from "@/assets/images/Banner01.png";
// import banner2 from "@/assets/images/Banner02.png";
// import banner3 from "@/assets/images/Banner03.png";
// import banner4 from "@/assets/images/Banner04.png";

// const slides = [
//   { id: 1, image: banner1 },
//   { id: 2, image: banner2 },
//   { id: 3, image: banner3 },
//   { id: 4, image: banner4 },
// ];

// const BannerSlider: React.FC = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const goToPrevious = () =>
//     setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

//   const goToNext = () =>
//     setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

//   useEffect(() => {
//     const interval = setInterval(goToNext, 6000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="relative w-full overflow-hidden rounded-lg bg-gray-100">
//       {/* Slides - Using aspect ratio container */}
//       <div
//         className="relative w-full"
//         style={{ paddingBottom: "40%" }} // Adjust this percentage based on your banner aspect ratio
//         // Common ratios: 56.25% (16:9), 40% (5:2), 33.33% (3:1), 25% (4:1)
//       >
//         <div
//           className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
//           style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//         >
//           {slides.map((slide) => (
//             <div key={slide.id} className="min-w-full h-full relative">
//               <Image
//                 src={slide.image}
//                 alt={`Banner ${slide.id}`}
//                 fill
//                 priority={slide.id === 1}
//                 className="object-contain md:object-cover"
//                 sizes="100vw"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Arrows */}
//       <button
//         onClick={goToPrevious}
//         className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 transition"
//         aria-label="Previous slide"
//       >
//         <ChevronLeft className="text-white w-6 h-6 sm:w-8 sm:h-8" />
//       </button>

//       <button
//         onClick={goToNext}
//         className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 transition"
//         aria-label="Next slide"
//       >
//         <ChevronRight className="text-white w-6 h-6 sm:w-8 sm:h-8" />
//       </button>

//       {/* Dots */}
//       <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentIndex(index)}
//             className={`rounded-full transition-all ${
//               index === currentIndex
//                 ? "w-8 sm:w-10 h-2 bg-white"
//                 : "w-2.5 h-2 bg-white/50"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BannerSlider;