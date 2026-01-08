import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Types and Interfaces
interface Button {
  text: string;
  variant: "primary" | "secondary";
  onClick?: () => void;
}

export interface Slide {
  image: string;
  title?: string;
  description?: string;
  badge?: string;
  buttons?: Button[];
}

interface CarouselProps {
  slides: Slide[];
  autoPlayInterval?: number;
  showControls?: boolean;
  showDots?: boolean;
  className?: string;
}

// Custom Carousel Component
const Carousel: React.FC<CarouselProps> = ({
  slides,
  autoPlayInterval = 4000,
  showControls = true,
  showDots = true,
  className = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);

  const goToSlide = (index: number): void => {
    setCurrentIndex(index);
  };

  const goToPrevious = useCallback((): void => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const goToNext = useCallback((): void => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      goToNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext, autoPlayInterval]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>): void => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = (): void => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      goToNext();
    } else if (distance < -minSwipeDistance) {
      goToPrevious();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  // Handle empty slides
  if (!slides || slides.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl">
        <p className="text-gray-400">No images available</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden group ${className}`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="min-w-full h-full relative">
            {/* Image */}
            <img
              src={slide.image}
              alt={slide.title || `Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Overlay - only show if there's content */}
            {(slide.title ||
              slide.description ||
              slide.badge ||
              slide.buttons) && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            )}

            {/* Content - only show if there's any content */}
            {(slide.title ||
              slide.description ||
              slide.badge ||
              slide.buttons) && (
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                {slide.badge && (
                  <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                    {slide.badge}
                  </span>
                )}
                {slide.title && (
                  <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4">
                    {slide.title}
                  </h2>
                )}
                {slide.description && (
                  <p className="text-lg md:text-xl mb-6 opacity-90 max-w-2xl">
                    {slide.description}
                  </p>
                )}
                {slide.buttons && (
                  <div className="flex flex-wrap gap-4">
                    {slide.buttons.map((button, btnIndex) => (
                      <button
                        key={btnIndex}
                        onClick={button.onClick}
                        className={`px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 ${
                          button.variant === "primary"
                            ? "bg-white text-gray-900 hover:bg-gray-100"
                            : "bg-transparent border-2 border-white hover:bg-white hover:text-gray-900"
                        }`}
                      >
                        {button.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Previous Button - only show if more than 1 slide */}
      {showControls && slides.length > 1 && (
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
      )}

      {/* Next Button - only show if more than 1 slide */}
      {showControls && slides.length > 1 && (
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      )}

      {/* Dots Navigation - only show if more than 1 slide */}
      {showDots && slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "bg-white w-8 h-3"
                  : "bg-white/50 w-3 h-3 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div> 
  );
};

export default Carousel;
