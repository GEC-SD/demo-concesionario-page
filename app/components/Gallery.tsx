"use client";

import { useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-3">
      <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-neutral-200 shadow-xl shadow-black/10">
        <img src={images[active]} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Ver foto ${index + 1}`}
            onClick={() => setActive(index)}
            className={`focus-ring aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${
              active === index ? "border-[#ff6a00] opacity-100" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
