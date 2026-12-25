"use client";

import { useRef, useState } from "react";

const options = [
  {
    title: "Mall Hopping",
    description: "Just roaming around the mall and exploring.",
    color: "#6366f1",
  },
  {
    title: "Chai & Chill",
    description: "Going out for chai, then heading home to relax.",
    color: "#06b6d4",
  },
  {
    title: "Dinner & Shisha",
    description: "Having dinner at home, then going out for shisha.",
    color: "#f59e0b",
  },
  {
    title: "Souq Waqif",
    description: "Exploring Souq Waqif, but no shisha.",
    color: "#ec4899",
  },
];

export default function Home() {
  const [rotation, setRotation] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);

  const rotationRef = useRef(0);
  const spinningRef = useRef(false);

  const spinWheel = () => {
    if (spinningRef.current) return;

    spinningRef.current = true;
    setSpinning(true);
    setSelected(null);

    // Randomly choose one of the four options.
    const randomIndex = Math.floor(Math.random() * options.length);

    // Align the chosen segment with the top pointer.
    const targetAngle = (315 - randomIndex * 90 + 360) % 360;
    const currentAngle = rotationRef.current % 360;
    const adjustment =
      (targetAngle - currentAngle + 360) % 360;

    const newRotation =
      rotationRef.current + 360 * 6 + adjustment;

    rotationRef.current = newRotation;
    setRotation(newRotation);

    setTimeout(() => {
      setSelected(randomIndex);
      setSpinning(false);
      spinningRef.current = false;
    }, 4500);
  };

  const resetWheel = () => {
    if (spinningRef.current) return;
    setSelected(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 flex items-center justify-center p-5">
      <div className="w-full max-w-xl text-center">

        <h1 className="text-4xl font-extrabold text-white mb-3">
          What's the Plan Tonight?
        </h1>

        <p className="text-gray-300 mb-8">
          Can't decide? Let the wheel choose!
        </p>

        {/* Spinning Wheel */}
        <div className="relative w-80 h-80 max-w-full aspect-square mx-auto mb-10">

          {/* Top Pointer */}
          <div
            className="absolute -top-5 left-1/2 -translate-x-1/2 z-20"
            style={{
              width: 0,
              height: 0,
              borderLeft: "16px solid transparent",
              borderRight: "16px solid transparent",
              borderTop: "32px solid white",
            }}
          />

          {/* Wheel */}
          <div
            className="w-full h-full rounded-full border-8 border-white shadow-2xl relative overflow-hidden"
            style={{
              background: `conic-gradient(
                ${options[0].color} 0deg 90deg,
                ${options[1].color} 90deg 180deg,
                ${options[2].color} 180deg 270deg,
                ${options[3].color} 270deg 360deg
              )`,
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? "transform 4.5s cubic-bezier(0.12, 0.7, 0.12, 1)"
                : "none",
            }}
          >
            {options.map((option, index) => {
              const angle = index * 90 + 45;
              const radians = ((angle - 90) * Math.PI) / 180;

              return (
                <div
                  key={index}
                  className="absolute text-white text-center text-sm font-bold"
                  style={{
                    left: `${50 + 30 * Math.cos(radians)}%`,
                    top: `${50 + 30 * Math.sin(radians)}%`,
                    transform: "translate(-50%, -50%)",
                    width: "85px",
                  }}
                >
                  {option.title}
                </div>
              );
            })}
          </div>

          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg z-10">
            <span className="text-indigo-700 font-bold text-sm">
              GO!
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">

          <button
            onClick={spinWheel}
            disabled={spinning}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition"
          >
            {spinning
              ? "Choosing..."
              : selected !== null
              ? "Spin Again"
              : "Spin the Wheel"}
          </button>

          <button
            onClick={resetWheel}
            disabled={spinning}
            className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold transition"
          >
            Reset
          </button>
        </div>

        {/* Selected Option */}
        {selected !== null && (
          <div className="mt-10 bg-white rounded-2xl p-8 shadow-2xl">

            <p className="text-indigo-600 font-bold mb-3">
              TONIGHT'S PLAN IS...
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
              {options[selected].title}
            </h2>

            <p className="text-lg text-gray-600">
              {options[selected].description}
            </p>

            <p className="text-green-600 font-bold mt-5">
              Decision made! Let's go!
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="text-gray-400 text-sm mt-10">
          Four options. One decision. Let fate decide! Made by Shanuka
        </p>

      </div>
    </main>
  );
}