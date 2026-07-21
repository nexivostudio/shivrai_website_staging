"use client";

import { useState } from "react";

interface GalleryImage {
  src: string;
  alt: string;
}

interface Props {
  images: GalleryImage[];
}

export default function ProjectGallery({ images }: Props) {
  const [activeThumb, setActiveThumb] = useState(0);

  return (
    <div>
      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden h-[420px] md:h-[540px] bg-[#C9C6BE] mb-4">
        <img
          src={images[activeThumb].src}
          alt={images[activeThumb].alt}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveThumb(i)}
            className={`shrink-0 w-[90px] h-[60px] md:w-[110px] md:h-[72px] rounded-lg overflow-hidden bg-[#C9C6BE] transition-all ${
              activeThumb === i
                ? "ring-2 ring-[#C8571E]"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}