"use client";

const preferences = [
  { id: "halal", emoji: "☪️", label: "Halal" },
  { id: "sehat", emoji: "🥬", label: "Sehat" },
  { id: "junk", emoji: "🍔", label: "Junk Food" },
];

export default function PreferenceSelector({ value = [], onChange }) {
  const togglePreference = (prefId) => {
    if (value.includes(prefId)) {
      onChange(value.filter((v) => v !== prefId));
    } else {
      onChange([...value, prefId]);
    }
  };

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: "0.15s", animationFillMode: "forwards", opacity: 0 }}>
      {/* Section Title */}
      <div className="text-center mb-5">
        <h3 className="text-base font-bold text-white/60 mb-0.5 tracking-tight">
          Preferensi <span className="text-white/30 font-medium">(opsional)</span>
        </h3>
        <p className="text-xs text-white/30 font-medium">Bisa pilih lebih dari satu</p>
      </div>

      {/* Preference Chips */}
      <div className="flex flex-wrap justify-center gap-3">
        {preferences.map((pref) => {
          const isActive = value.includes(pref.id);
          return (
            <button
              key={pref.id}
              onClick={() => togglePreference(pref.id)}
              className={`relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold
                         transition-all duration-400 active:scale-90 group
                         ${
                           isActive
                             ? "bg-gradient-to-r from-[#ff6b35]/15 to-[#ff3366]/15 text-white border border-[#ff6b35]/30 shadow-[0_0_20px_rgba(255,107,53,0.15),0_4px_16px_rgba(0,0,0,0.2)]"
                             : "bg-white/[0.03] text-white/40 border border-white/[0.06] hover:bg-white/[0.06] hover:text-white/60 hover:border-white/[0.12] hover:shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:scale-105"
                         }`}
              id={`pref-${pref.id}`}
              aria-label={`Preferensi ${pref.label}`}
              aria-pressed={isActive}
            >
              <span className={`transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`}>
                {pref.emoji}
              </span>
              <span>{pref.label}</span>
              {isActive && (
                <>
                  <span className="ml-0.5 text-xs text-[#ff6b35]">✓</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 animate-shimmer pointer-events-none" />
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
