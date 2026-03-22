"use client";

import { useState } from "react";

function formatRupiah(value) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(value);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  if (diff < 3600000) {
    const mins = Math.floor(diff / 60000);
    return mins <= 1 ? "Baru aja" : `${mins}m lalu`;
  }
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours}j lalu`;
  }
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000);
    return `${days}h lalu`;
  }
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

const moodEmojis = {
  pedas: "🔥",
  manis: "🍬",
  ringan: "🥗",
  kenyang: "🍖",
};

export default function History({ isOpen, onClose, history = [], onClear }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 z-50 h-full w-full max-w-md animate-slide-in-right">
        <div className="h-full bg-[#06060a]/95 backdrop-blur-2xl border-l border-white/[0.06] flex flex-col
                        shadow-[-8px_0_40px_rgba(0,0,0,0.5)]">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">📋 Riwayat</h2>
              <p className="text-xs text-white/30 font-medium mt-0.5">
                {history.length} rekomendasi tersimpan
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              {history.length > 0 && (
                <button
                  onClick={onClear}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-red-400 
                             bg-red-500/10 border border-red-500/15
                             hover:bg-red-500/20 hover:border-red-500/30
                             hover:shadow-[0_0_16px_rgba(239,68,68,0.1)]
                             transition-all duration-300 active:scale-95"
                  id="clear-history"
                >
                  Hapus Semua
                </button>
              )}
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] 
                           flex items-center justify-center text-white/40 
                           hover:bg-white/[0.08] hover:text-white/70 hover:border-white/[0.15]
                           transition-all duration-300 active:scale-90"
                id="close-history"
                aria-label="Tutup riwayat"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center px-8">
                <span className="text-6xl mb-5 animate-float">🤷</span>
                <p className="text-white/50 font-bold text-lg">Belum ada history nih</p>
                <p className="text-sm text-white/25 mt-2 leading-relaxed">
                  Coba cari rekomendasi dulu yuk!
                </p>
              </div>
            ) : (
              history.map((item, index) => (
                <div
                  key={index}
                  className="glass-card p-4 cursor-pointer"
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                >
                  {/* Summary Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl drop-shadow-[0_0_8px_rgba(255,107,53,0.2)]">
                        {moodEmojis[item.mood] || "🍽️"}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white leading-snug">
                          {item.recommendations
                            .map((r) => r.food.name)
                            .join(", ")}
                        </p>
                        <p className="text-xs text-white/30 font-medium mt-0.5">
                          {formatRupiah(item.budget)} · {item.mood.charAt(0).toUpperCase() + item.mood.slice(1)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-white/20 font-semibold">
                        {formatDate(item.date)}
                      </p>
                      <span
                        className={`text-xs text-white/20 transition-transform duration-300 inline-block mt-1 ${
                          expandedIndex === index ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </div>
                  </div>

                  {/* Expanded */}
                  {expandedIndex === index && (
                    <div className="mt-3.5 pt-3.5 border-t border-white/[0.05] space-y-2.5 animate-fade-in-up">
                      {item.recommendations.map((rec, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]
                                     transition-all duration-300 hover:bg-white/[0.04]"
                        >
                          <span className="text-xl">{rec.food.emoji}</span>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-white/80">{rec.food.name}</p>
                            <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{rec.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
