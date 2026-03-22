"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import BudgetSelector from "./components/BudgetSelector";
import MoodSelector from "./components/MoodSelector";
import PreferenceSelector from "./components/PreferenceSelector";
import ResultCard from "./components/ResultCard";
import LoadingAnimation from "./components/LoadingAnimation";
import ShareButton from "./components/ShareButton";
import History from "./components/History";

const HISTORY_KEY = "makan-apa-history";

function getHistory() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export default function Home() {
  const [budget, setBudget] = useState(15000);
  const [mood, setMood] = useState(null);
  const [preferences, setPreferences] = useState([]);

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!mood) return;

    setIsLoading(true);
    setError(null);
    setStep(3);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ budget, mood, preferences }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan");
      }

      setResults(data);

      if (data.recommendations && data.recommendations.length > 0) {
        const entry = {
          date: new Date().toISOString(),
          budget,
          mood,
          preferences,
          recommendations: data.recommendations,
        };
        const updatedHistory = [entry, ...getHistory()].slice(0, 20);
        saveHistory(updatedHistory);
        setHistory(updatedHistory);
      }
    } catch (err) {
      setError(err.message || "Waduh error nih, coba lagi ya! 😅");
    } finally {
      setIsLoading(false);
    }
  }, [budget, mood, preferences]);

  const handleReset = () => {
    setStep(1);
    setMood(null);
    setPreferences([]);
    setResults(null);
    setError(null);
  };

  const handleClearHistory = () => {
    if (window.confirm("Yakin mau hapus semua riwayat?")) {
      saveHistory([]);
      setHistory([]);
    }
  };

  const canProceedStep1 = budget >= 2000;
  const canProceedStep2 = mood !== null;

  // Step indicator component
  const StepIndicator = () => (
    <div className="flex justify-center items-center gap-2.5 mt-8">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`rounded-full transition-all duration-500 ease-out ${
            s === step
              ? "w-10 h-2 bg-gradient-to-r from-[#ff6b35] to-[#ff3366] shadow-[0_0_12px_rgba(255,107,53,0.4)]"
              : s < step
              ? "w-2 h-2 bg-white/30"
              : "w-2 h-2 bg-white/[0.08]"
          }`}
        />
      ))}
    </div>
  );

  return (
    <>
      <Header
        onHistoryClick={() => setIsHistoryOpen(true)}
        historyCount={history.length}
      />

      <main className="flex-1 flex flex-col">
        {/* ====== ANIMATED BACKGROUND ====== */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {/* Floating orbs */}
          <div className="bg-orb bg-orb-1 -top-48 -right-48" />
          <div className="bg-orb bg-orb-2 -bottom-48 -left-48" />
          <div className="bg-orb bg-orb-3 top-1/3 left-1/2" />
          
          {/* Grid pattern subtle */}
          <div className="absolute inset-0 opacity-[0.02]"
               style={{
                 backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                                   linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                 backgroundSize: '60px 60px',
               }} />
        </div>

        {/* Noise texture overlay */}
        <div className="noise-overlay" />

        <div className="relative z-10 flex-1 flex flex-col max-w-lg mx-auto w-full px-5 pb-10">
          {/* ======= STEP 1: BUDGET ======= */}
          {step === 1 && (
            <div className="flex-1 flex flex-col justify-center py-10">
              {/* Hero */}
              <div className="text-center mb-12 animate-fade-in-up">
                <div className="relative inline-block mb-5">
                  <span className="text-7xl block animate-float 
                                   drop-shadow-[0_0_30px_rgba(255,107,53,0.3)]">🍜</span>
                  {/* Hero glow behind emoji */}
                  <div className="absolute inset-0 bg-[#ff6b35]/10 rounded-full blur-3xl scale-150 animate-pulse-glow" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight tracking-tight">
                  Bingung Mau <br />
                  <span className="gradient-text animate-text-glow">Makan Apa?</span>
                </h1>
                <p className="text-white/40 text-sm max-w-xs mx-auto font-medium leading-relaxed">
                  AI bantu kamu pilih makanan yang pas<br />berdasarkan budget &amp; mood! ✨
                </p>
              </div>

              <BudgetSelector value={budget} onChange={setBudget} />

              {/* Next Button */}
              <div className="mt-10 animate-fade-in-up" style={{ animationDelay: "0.2s", animationFillMode: "forwards", opacity: 0 }}>
                <button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="w-full py-4.5 rounded-2xl font-extrabold text-lg text-white btn-primary"
                  id="next-step-1"
                >
                  Lanjut Pilih Mood →
                </button>
              </div>

              <StepIndicator />
            </div>
          )}

          {/* ======= STEP 2: MOOD + PREFERENCES ======= */}
          {step === 2 && (
            <div className="flex-1 flex flex-col justify-center py-10">
              <MoodSelector value={mood} onChange={setMood} />

              <div className="mt-10">
                <PreferenceSelector value={preferences} onChange={setPreferences} />
              </div>

              {/* Action Buttons */}
              <div className="mt-10 space-y-3.5 animate-fade-in-up" style={{ animationDelay: "0.25s", animationFillMode: "forwards", opacity: 0 }}>
                <button
                  onClick={handleSubmit}
                  disabled={!canProceedStep2}
                  className="w-full py-4.5 rounded-2xl font-extrabold text-lg text-white btn-primary animate-pulse-glow"
                  id="submit-button"
                >
                  🔍 Cari Makan!
                </button>

                <button
                  onClick={() => setStep(1)}
                  className="w-full py-3.5 rounded-2xl text-sm btn-secondary"
                  id="back-step-2"
                >
                  ← Ubah Budget
                </button>
              </div>

              <StepIndicator />
            </div>
          )}

          {/* ======= STEP 3: RESULTS ======= */}
          {step === 3 && (
            <div className="flex-1 flex flex-col py-8">
              {isLoading ? (
                <LoadingAnimation />
              ) : error ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in-up px-4">
                  <span className="text-6xl mb-5 animate-float">😵</span>
                  <p className="text-white/60 font-bold text-lg mb-2">{error}</p>
                  <button
                    onClick={handleSubmit}
                    className="mt-5 px-8 py-3 rounded-2xl font-bold text-sm btn-primary"
                    id="retry-button"
                  >
                    Coba Lagi 🔄
                  </button>
                </div>
              ) : results ? (
                <div className="space-y-5">
                  {/* Budget message */}
                  {results.budgetMessage && (
                    <div className="text-center animate-fade-in-up">
                      <p className="text-sm text-white/50 font-semibold">
                        {results.budgetMessage}
                      </p>
                    </div>
                  )}

                  {/* Mood note */}
                  {results.moodNote && (
                    <div className="text-center animate-fade-in-up p-4 glass-card">
                      <p className="text-xs text-white/40 font-medium">{results.moodNote}</p>
                    </div>
                  )}

                  {/* No results */}
                  {results.recommendations.length === 0 ? (
                    <div className="text-center py-12 animate-fade-in-up">
                      <span className="text-6xl mb-5 block animate-float">😭</span>
                      <p className="text-white/50 font-bold text-lg">
                        {results.budgetMessage}
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="text-center mb-2 animate-fade-in-up">
                        <h2 className="text-xl font-extrabold text-white tracking-tight">
                          🎯 Rekomendasi buat kamu
                        </h2>
                      </div>

                      {results.recommendations.map((rec, index) => (
                        <ResultCard
                          key={index}
                          food={rec.food}
                          reason={rec.reason}
                          index={index}
                        />
                      ))}
                    </>
                  )}

                  {/* Alternatives */}
                  {results.alternatives && results.alternatives.length > 0 && (
                    <div className="mt-8 animate-card-appear" style={{ animationDelay: "0.5s", animationFillMode: "forwards", opacity: 0 }}>
                      <h3 className="text-sm font-bold text-white/30 mb-4 text-center tracking-wide uppercase">
                        Alternatif lain ✨
                      </h3>
                      <div className="space-y-2.5">
                        {results.alternatives.map((alt, index) => (
                          <div
                            key={index}
                            className="glass-card p-4 flex items-center gap-3.5"
                          >
                            <span className="text-2xl drop-shadow-[0_0_8px_rgba(255,107,53,0.2)]">{alt.food.emoji}</span>
                            <div className="flex-1">
                              <p className="text-sm font-bold text-white/60">{alt.food.name}</p>
                              <p className="text-xs text-white/30 mt-0.5">{alt.reason}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Share */}
                  {results.recommendations.length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-sm font-bold text-white/30 mb-4 text-center tracking-wide uppercase">
                        Share ke temen 📲
                      </h3>
                      <ShareButton
                        recommendations={results.recommendations}
                        budget={budget}
                        mood={mood}
                      />
                    </div>
                  )}

                  {/* Reset */}
                  <div className="mt-8 animate-card-appear" style={{ animationDelay: "0.6s", animationFillMode: "forwards", opacity: 0 }}>
                    <button
                      onClick={handleReset}
                      className="w-full py-4 rounded-2xl text-base btn-secondary font-bold"
                      id="reset-button"
                    >
                      🔄 Coba Lagi
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </main>

      {/* History Panel */}
      <History
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClear={handleClearHistory}
      />
    </>
  );
}
