"use client";

export default function Header({ onHistoryClick, historyCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="relative overflow-hidden">
        {/* Glassmorphism navbar */}
        <div className="bg-[#06060a]/70 backdrop-blur-2xl border-b border-white/[0.06]
                        shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
          <div className="max-w-lg mx-auto px-5 py-3.5 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2.5 group cursor-default">
              <span className="text-2xl animate-float drop-shadow-[0_0_12px_rgba(255,107,53,0.4)]">🍜</span>
              <h1 className="text-lg font-extrabold gradient-text tracking-tight animate-text-glow">
                Makan Apa?
              </h1>
            </div>

            {/* History Button */}
            <button
              onClick={onHistoryClick}
              className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl
                         bg-white/[0.04] border border-white/[0.08]
                         hover:bg-white/[0.08] hover:border-white/[0.15]
                         hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]
                         transition-all duration-400 ease-out text-sm text-white/60 hover:text-white/90
                         active:scale-95 group"
              aria-label="Riwayat rekomendasi"
              id="history-button"
            >
              <span className="text-base transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-5deg]">📋</span>
              <span className="hidden sm:inline font-medium">Riwayat</span>
              {historyCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full 
                               bg-gradient-to-r from-[#ff6b35] to-[#ff3366] 
                               text-[10px] font-bold text-white 
                               flex items-center justify-center
                               animate-bounce-in
                               shadow-[0_0_12px_rgba(255,107,53,0.5)]">
                  {historyCount > 9 ? "9+" : historyCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff6b35]/20 to-transparent" />
      </div>
    </header>
  );
}
