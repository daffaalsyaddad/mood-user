"use client";

export default function ShareButton({ recommendations, budget, mood }) {
  const formatShareText = () => {
    if (!recommendations || recommendations.length === 0) return "";

    let text = `🍜 Makan Apa Hari Ini?\n\n`;
    text += `💰 Budget: Rp ${new Intl.NumberFormat("id-ID").format(budget)}\n`;
    text += `✨ Mood: ${mood}\n\n`;
    text += `🎯 Rekomendasi AI:\n`;

    recommendations.forEach((rec, i) => {
      text += `\n${i + 1}. ${rec.food.emoji} ${rec.food.name}\n`;
      text += `   └ ${rec.reason}\n`;
    });

    text += `\n---\nCari rekomendasi makanan lo di makanapahariini.vercel.app 🔥`;
    return text;
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(formatShareText());
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formatShareText());
      showToast("Tersalin! Paste ke Instagram Story ✅");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = formatShareText();
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("Tersalin! ✅");
    }
  };

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.className =
      "fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl text-white text-sm font-bold shadow-[0_8px_32px_rgba(255,107,53,0.3)] animate-toast-in";
    toast.style.background = "linear-gradient(135deg, #ff6b35, #ff3366)";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(10px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Makan Apa Hari Ini?",
          text: formatShareText(),
        });
      } catch { /* User cancelled */ }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up">
      {/* WhatsApp */}
      <button
        onClick={shareToWhatsApp}
        className="flex-1 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl
                   bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366]
                   hover:bg-[#25D366]/20 hover:border-[#25D366]/40
                   hover:shadow-[0_0_24px_rgba(37,211,102,0.15),0_4px_16px_rgba(0,0,0,0.2)]
                   hover:scale-[1.02] hover:-translate-y-0.5
                   transition-all duration-400 active:scale-95 font-bold text-sm group"
        id="share-whatsapp"
      >
        <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        WhatsApp
      </button>

      {/* Copy for Instagram */}
      <button
        onClick={copyToClipboard}
        className="flex-1 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl
                   bg-gradient-to-r from-purple-500/10 to-pink-500/10 
                   border border-purple-500/20 text-purple-400
                   hover:from-purple-500/20 hover:to-pink-500/20 hover:border-purple-500/40
                   hover:shadow-[0_0_24px_rgba(168,85,247,0.15),0_4px_16px_rgba(0,0,0,0.2)]
                   hover:scale-[1.02] hover:-translate-y-0.5
                   transition-all duration-400 active:scale-95 font-bold text-sm group"
        id="share-copy"
      >
        <span className="transition-transform duration-300 group-hover:scale-110">📋</span>
        Copy Text
      </button>

      {/* Native Share (mobile) */}
      {typeof navigator !== "undefined" && navigator.share && (
        <button
          onClick={handleNativeShare}
          className="flex-1 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl
                     bg-white/[0.04] border border-white/[0.08] text-white/60
                     hover:bg-white/[0.08] hover:border-white/[0.15] hover:text-white/80
                     hover:shadow-[0_4px_16px_rgba(0,0,0,0.2)]
                     hover:scale-[1.02] hover:-translate-y-0.5
                     transition-all duration-400 active:scale-95 font-bold text-sm group"
          id="share-native"
        >
          <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">📤</span>
          Share
        </button>
      )}
    </div>
  );
}
