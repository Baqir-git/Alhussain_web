"use client";

import { useState } from "react";

export default function ImageSlider({ images = [], alt = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = images.length > 0 ? images : ["/images/logo.jpeg"];

  function goTo(index) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray-100">
        <img
          src={slides[activeIndex]}
          alt={`${alt} — image ${activeIndex + 1}`}
          className="h-full w-full object-cover"
        />
        <img
          src="/images/logo.jpeg"
          alt="Al Hussain"
          className="absolute left-3 top-3 z-20 h-8 w-8 rounded-md border border-white/60 bg-white/80 p-0.5 object-cover shadow-sm"
        />

        {slides.length > 1 && (
          <>
            <button
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-700 hover:bg-white"
            >
              ‹
            </button>
            <button
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-700 hover:bg-white"
            >
              ›
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {slides.map((src, index) => (
            <button
              key={src + index}
              onClick={() => setActiveIndex(index)}
              className={`h-16 w-20 flex-shrink-0 overflow-hidden rounded-md border-2 ${
                index === activeIndex ? "border-primary" : "border-transparent"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
