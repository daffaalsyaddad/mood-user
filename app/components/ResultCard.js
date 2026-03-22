"use client";

function formatRupiah(value) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(value);
}

export default function ResultCard({ food, reason, index = 0 }) {
  return (
    <div
      className="glass-card-strong p-5 gradient-border animate-card-appear opacity-0 group"
      style={{ animationDelay: `${0.1 + index * 0.15}s`, animationFillMode: "forwards" }}
      id={`result-card-${index}`}
    >
      {/* Header: Emoji + Name + Price */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <span className="text-4xl block transition-transform duration-400 group-hover:scale-110 group-hover:rotate-[-5deg]
                           drop-shadow-[0_0_16px_rgba(255,107,53,0.3)]">
              {food.emoji}
            </span>
            {/* Emoji glow */}
            <div className="absolute inset-0 bg-[#ff6b35]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white tracking-tight group-hover:gradient-text transition-all duration-300">
              {food.name}
            </h3>
            <p className="text-xs text-white/35 font-medium leading-relaxed mt-0.5">{food.description}</p>
          </div>
        </div>
        <div className="shrink-0 ml-3 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#ff6b35]/15 to-[#ff3366]/15 
                        border border-[#ff6b35]/20 backdrop-blur-sm
                        shadow-[0_0_12px_rgba(255,107,53,0.1)]">
          <span className="text-[11px] font-bold gradient-text whitespace-nowrap">
            {formatRupiah(food.priceMin)} - {formatRupiah(food.priceMax)}
          </span>
        </div>
      </div>

      {/* AI Reason — Chat Bubble */}
      <div className="relative mt-4 p-4 rounded-2xl rounded-tl-md 
                      bg-white/[0.03] border border-white/[0.05]
                      shadow-[0_2px_12px_rgba(0,0,0,0.1)_inset]
                      transition-all duration-300 group-hover:bg-white/[0.05] group-hover:border-white/[0.08]">
        {/* Chat tail */}
        <div className="absolute -top-1.5 left-4 w-3 h-3 bg-white/[0.03] border-l border-t border-white/[0.05] rotate-45 
                        group-hover:bg-white/[0.05] transition-colors duration-300" />
        <p className="text-sm text-white/75 leading-relaxed font-medium relative z-10">{reason}</p>
      </div>

      {/* Fun Fact */}
      {food.funFact && (
        <div className="mt-4 flex items-start gap-2.5 text-xs text-white/30 group-hover:text-white/45 transition-colors duration-300">
          <span className="text-sm opacity-70">💡</span>
          <span className="italic leading-relaxed">{food.funFact}</span>
        </div>
      )}
    </div>
  );
}
