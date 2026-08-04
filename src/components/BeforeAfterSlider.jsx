import { useState } from "react";

export default function BeforeAfterSlider({ before, after }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-black border border-zinc-800">

      <img
        src={after}
        alt="After"
        className="w-full h-auto block"
        draggable={false}
      />

      <img
        src={before}
        alt="Before"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{
          clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`,
        }}
      />

      <div
        className="absolute top-0 bottom-0 w-1 bg-white"
        style={{
          left: `calc(${position}% - 2px)`,
        }}
      >
        <div className="absolute left-1/2 top-1/2 w-10 h-10 rounded-full bg-white -translate-x-1/2 -translate-y-1/2 shadow-xl" />
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 opacity-0 cursor-ew-resize"
      />

    </div>
  );
}