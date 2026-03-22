"use client";

import { useState, useEffect } from "react";

const foodEmojis = ["🍜", "🍛", "🍕", "🌮", "🍔", "🍗", "🍲", "🥘", "🍳", "🍢"];
const loadingTexts = [
  "AI lagi mikir... 🤔",
  "Cari yang paling pas...",
  "Bentar ya, lagi milih...",
  "Scroll menu dulu... 📋",
  "Hampir ketemu nih! ✨",
];

export default function LoadingAnimation() {
  const [textIndex, setTextIndex] = useState(0);
  const [emojiIndex, setEmojiIndex] = useState(0);

  useEffect(() => {
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1500);

    const emojiTimer = setInterval(() => {
      setEmojiIndex((prev) => (prev + 1) % foodEmojis.length);
    }, 300);

    return () => {
      clearInterval(textTimer);
      clearInterval(emojiTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
      {/* Spinning Ring + Food Emoji */}
      <div className="relative w-28 h-28 mb-10">
        {/* Outer glow */}
        <div className="absolute inset-[-8px] rounded-full bg-gradient-to-r from-[#ff6b35]/10 to-[#ff3366]/10 blur-xl animate-pulse-glow" />
        
        {/* Spinning ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/[0.08] animate-spin-slow" />
        
        {/* Inner gradient ring */}
        <div className="absolute inset-1 rounded-full border border-[#ff6b35]/20" 
             style={{ animation: "spin-slow 6s linear infinite reverse" }} />
        
        {/* Center emoji */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl transition-all duration-200 drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">
            {foodEmojis[emojiIndex]}
          </span>
        </div>
      </div>

      {/* Loading Text */}
      <p className="text-lg font-bold text-white/60 transition-all duration-500 text-center mb-2 animate-text-glow">
        {loadingTexts[textIndex]}
      </p>
      <p className="text-xs text-white/25 font-medium">Tunggu sebentar ya~</p>

      {/* Shimmer Skeleton Cards */}
      <div className="w-full mt-10 space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="glass-card p-5 opacity-40"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] animate-shimmer" />
              <div className="flex-1 space-y-2.5">
                <div className="h-3.5 bg-white/[0.04] rounded-full w-2/3 animate-shimmer" style={{ animationDelay: `${i * 0.15}s` }} />
                <div className="h-2.5 bg-white/[0.04] rounded-full w-1/2 animate-shimmer" style={{ animationDelay: `${i * 0.25}s` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
