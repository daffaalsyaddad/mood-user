"use client";

const presets = [
  { label: "10k", value: 10000 },
  { label: "15k", value: 15000 },
  { label: "20k", value: 20000 },
  { label: "25k", value: 25000 },
  { label: "30k", value: 30000 },
];

function getBudgetEmoji(value) {
  if (value <= 8000) return "💸";
  if (value <= 15000) return "🪙";
  if (value <= 25000) return "💰";
  return "👑";
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function getBudgetGlow(value) {
  const pct = (value - 2000) / (50000 - 2000);
  if (pct < 0.3) return "drop-shadow-[0_0_20px_rgba(255,107,53,0.3)]";
  if (pct < 0.6) return "drop-shadow-[0_0_30px_rgba(255,107,53,0.4)]";
  return "drop-shadow-[0_0_40px_rgba(255,51,102,0.5)]";
}

export default function BudgetSelector({ value, onChange }) {
  const percentage = ((value - 2000) / (50000 - 2000)) * 100;

  return (
    <div className="animate-fade-in-up">
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-white mb-1.5 tracking-tight">
          Budget kamu berapa? {getBudgetEmoji(value)}
        </h2>
        <p className="text-sm text-white/40 font-medium">
          Geser slider atau pilih preset di bawah
        </p>
      </div>

      {/* Budget Display */}
      <div className="text-center mb-8">
        <div className={`inline-flex items-baseline gap-1.5 transition-all duration-300 ${getBudgetGlow(value)}`}>
          <span className="text-base font-semibold text-white/40">Rp</span>
          <span className="text-6xl font-black gradient-text tabular-nums tracking-tighter transition-all duration-300 animate-text-glow">
            {formatRupiah(value)}
          </span>
        </div>
      </div>

      {/* Slider Container */}
      <div className="px-3 mb-8 relative">
        {/* Glow track behind the slider */}
        <div 
          className="absolute top-1/2 left-3 h-1.5 rounded-full -translate-y-1/2 transition-all duration-300 pointer-events-none"
          style={{ 
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, #ff6b35, #ff3366)',
            boxShadow: '0 0 20px rgba(255, 107, 53, 0.4), 0 0 40px rgba(255, 107, 53, 0.15)',
            opacity: 0.6,
          }}
        />
        
        <input
          type="range"
          min={2000}
          max={50000}
          step={1000}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full cursor-pointer relative z-10"
          id="budget-slider"
          aria-label="Budget selector"
        />
        <div className="flex justify-between mt-3 text-xs text-white/25 font-semibold tracking-wide">
          <span>Rp 2.000</span>
          <span>Rp 50.000</span>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap justify-center gap-2.5">
        {presets.map((preset) => (
          <button
            key={preset.value}
            onClick={() => onChange(preset.value)}
            className={`relative overflow-hidden px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-400
                       active:scale-90
                       ${
                         value === preset.value
                           ? "bg-gradient-to-r from-[#ff6b35] to-[#ff3366] text-white shadow-[0_4px_20px_rgba(255,107,53,0.3),0_0_0_1px_rgba(255,255,255,0.1)_inset] scale-105"
                           : "bg-white/[0.04] text-white/50 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white/80 hover:border-white/[0.15] hover:shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:scale-105"
                       }`}
            id={`preset-${preset.label}`}
          >
            {preset.label}
            {value === preset.value && (
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 animate-shimmer pointer-events-none" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
