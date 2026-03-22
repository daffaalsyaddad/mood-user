"use client";

const moods = [
  {
    id: "pedas",
    emoji: "🔥",
    label: "Pedas",
    sublabel: "Yang nampol!",
    gradient: "from-red-500/20 via-orange-500/15 to-red-500/5",
    borderActive: "border-red-500/40",
    glow: "shadow-[0_0_30px_rgba(239,68,68,0.2),0_8px_32px_rgba(0,0,0,0.3)]",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(239,68,68,0.1),0_4px_16px_rgba(0,0,0,0.2)]",
  },
  {
    id: "manis",
    emoji: "🍬",
    label: "Manis",
    sublabel: "Mood booster",
    gradient: "from-pink-500/20 via-purple-500/15 to-pink-500/5",
    borderActive: "border-pink-500/40",
    glow: "shadow-[0_0_30px_rgba(236,72,153,0.2),0_8px_32px_rgba(0,0,0,0.3)]",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.1),0_4px_16px_rgba(0,0,0,0.2)]",
  },
  {
    id: "ringan",
    emoji: "🥗",
    label: "Ringan",
    sublabel: "Gak berat",
    gradient: "from-green-500/20 via-emerald-500/15 to-green-500/5",
    borderActive: "border-green-500/40",
    glow: "shadow-[0_0_30px_rgba(34,197,94,0.2),0_8px_32px_rgba(0,0,0,0.3)]",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(34,197,94,0.1),0_4px_16px_rgba(0,0,0,0.2)]",
  },
  {
    id: "kenyang",
    emoji: "🍖",
    label: "Kenyang",
    sublabel: "Full power!",
    gradient: "from-amber-500/20 via-yellow-500/15 to-amber-500/5",
    borderActive: "border-amber-500/40",
    glow: "shadow-[0_0_30px_rgba(245,158,11,0.2),0_8px_32px_rgba(0,0,0,0.3)]",
    hoverGlow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.1),0_4px_16px_rgba(0,0,0,0.2)]",
  },
];

export default function MoodSelector({ value, onChange }) {
  return (
    <div className="animate-fade-in-up">
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-white mb-1.5 tracking-tight">
          Lagi mood apa? ✨
        </h2>
        <p className="text-sm text-white/40 font-medium">Pilih salah satu mood kamu</p>
      </div>

      {/* Mood Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        {moods.map((mood, index) => {
          const isSelected = value === mood.id;
          return (
            <button
              key={mood.id}
              onClick={() => onChange(mood.id)}
              style={{ animationDelay: `${index * 0.08}s` }}
              className={`relative flex flex-col items-center justify-center gap-1.5 p-6 rounded-2xl 
                         border transition-all duration-400 cursor-pointer group
                         animate-fade-in-up opacity-0
                         ${
                           isSelected
                             ? `bg-gradient-to-br ${mood.gradient} ${mood.borderActive} ${mood.glow} scale-[1.03]`
                             : `bg-white/[0.03] border-white/[0.06] ${mood.hoverGlow} hover:bg-white/[0.05] hover:border-white/[0.12] hover:scale-[1.03]`
                         }`}
              style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "forwards" }}
              id={`mood-${mood.id}`}
              aria-label={`Mood ${mood.label}`}
              aria-pressed={isSelected}
            >
              {/* Emoji */}
              <span
                className={`text-5xl transition-all duration-400 
                  ${isSelected 
                    ? "scale-110 drop-shadow-[0_0_16px_rgba(255,107,53,0.4)]" 
                    : "group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
                  }`}
              >
                {mood.emoji}
              </span>

              {/* Label */}
              <span
                className={`text-sm font-bold transition-all duration-300 ${
                  isSelected ? "text-white" : "text-white/60 group-hover:text-white/80"
                }`}
              >
                {mood.label}
              </span>

              {/* Sublabel */}
              <span
                className={`text-[10px] font-medium transition-all duration-300 ${
                  isSelected ? "text-white/50" : "text-white/25 group-hover:text-white/40"
                }`}
              >
                {mood.sublabel}
              </span>

              {/* Selected checkmark */}
              {isSelected && (
                <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center animate-bounce-in border border-white/10">
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              {/* Inner glow on selected */}
              {isSelected && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
