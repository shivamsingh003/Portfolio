import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ScrollToNext from "./ScrollToNext";

const GLITCH_CHARS = "▓▒░█▄▀╗╔╝╚╬═║┼┤├┴┬";

const quotes = [
  { text: "The obstacle is the way.", author: "Marcus Aurelius" },
  { text: "What you seek is seeking you.", author: "Rumi" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "The journey is the reward.", author: "Taoist proverb" },
  { text: "Knowing yourself is the beginning of wisdom.", author: "Aristotle" },
  { text: "He who has a why can bear almost any how.", author: "Friedrich Nietzsche" },
  { text: "Fortune favors the bold.", author: "Virgil" },
  { text: "Wherever you go, there you are.", author: "Confucius" },
  { text: "The quieter you become, the more you can hear.", author: "Ram Dass" },
  { text: "Act without expectation.", author: "Lao Tzu" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "All that we are is the result of what we have thought.", author: "Buddha" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
];

const corruptText = (text: string) =>
  text.split("").map((c) =>
    c === " " ? c : Math.random() > 0.4
      ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
      : c
  ).join("");

const ThoughtsSection = () => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [scanlineActive, setScanlineActive] = useState(false);
  const [fragmentText, setFragmentText] = useState<string | null>(null);
  const [fadeIn, setFadeIn] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const glitchingRef = useRef(false);

  const transitionTo = useCallback((nextIdx: number) => {
    if (glitchingRef.current) return;
    glitchingRef.current = true;
    setFadeIn(false);
    setScanlineActive(true);
    const next = quotes[nextIdx];
    timerRef.current = setTimeout(() => {
      setScanlineActive(false);
      setFragmentText(corruptText(next.text));
      timerRef.current = setTimeout(() => {
        setFragmentText(null);
        setQuoteIdx(nextIdx);
        setFadeIn(true);
        glitchingRef.current = false;
      }, 300);
    }, 300);
  }, []);

  const goNext = useCallback(() => {
    transitionTo((quoteIdx + 1) % quotes.length);
  }, [quoteIdx, transitionTo]);

  const goPrev = useCallback(() => {
    transitionTo((quoteIdx - 1 + quotes.length) % quotes.length);
  }, [quoteIdx, transitionTo]);

  useEffect(() => {
    let elapsed = 0;
    setProgress(0);
    setFadeIn(true);

    const progressInterval = setInterval(() => {
      elapsed += 100;
      setProgress((elapsed / 6000) * 100);
    }, 100);

    const cycleTimer = setTimeout(() => {
      goNext();
    }, 6000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(cycleTimer);
      clearTimeout(timerRef.current);
    };
  }, [quoteIdx, goNext]);

  const current = quotes[quoteIdx];
  const displayText = fragmentText ?? current.text;

  return (
    <section id="thoughts" className="min-h-screen flex flex-col justify-center py-16 px-4 cursor-pen">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-primary neon-glow mb-4 uppercase tracking-[0.2em]">
        Quotes
      </h2>
      <p className="text-center text-muted-foreground text-sm mb-10 sm:mb-14">
        Auto-cycling transmissions
      </p>

      <div className="max-w-2xl mx-auto w-full flex items-center gap-2 sm:gap-4">
        {/* Left chevron */}
        <button
          onClick={goPrev}
          className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          aria-label="Previous quote"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Quote card */}
        <div className="flex-1 holo-panel rounded-xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px] relative overflow-hidden select-none">
          {/* Scanline noise overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.08) 2px, hsl(var(--primary) / 0.08) 4px)",
            }}
          />

          {scanlineActive && (
            <div
              className="absolute inset-0 pointer-events-none z-20 opacity-30"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.05) 2px, hsl(var(--primary) / 0.05) 4px)",
              }}
            />
          )}

          <span className="absolute top-3 left-4 sm:top-4 sm:left-6 text-3xl sm:text-4xl text-primary/10 font-serif">"</span>
          <span className="absolute bottom-3 right-4 sm:bottom-4 sm:right-6 text-3xl sm:text-4xl text-primary/10 font-serif">"</span>

          <p
            className={`relative z-30 text-center text-base sm:text-lg md:text-xl leading-relaxed italic transition-opacity duration-300 px-4 text-foreground/80 ${
              fadeIn && !fragmentText ? "opacity-100" : ""
            } ${!fadeIn && !fragmentText ? "opacity-0" : ""} ${
              scanlineActive ? "scanline-glitch" : ""
            } ${fragmentText ? "fragment-glitch opacity-100" : ""}`}
          >
            {displayText}
          </p>

          {!fragmentText && (
            <p
              className={`relative z-30 text-center text-xs sm:text-sm text-primary/40 mt-3 tracking-wide transition-opacity duration-300 ${
                fadeIn ? "opacity-100" : "opacity-0"
              }`}
            >
              — {current.author}
            </p>
          )}

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary/5">
            <div
              className="h-full bg-primary/30 transition-all duration-100 ease-linear"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        {/* Right chevron */}
        <button
          onClick={goNext}
          className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          aria-label="Next quote"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Quote counter */}
      <div className="flex justify-center gap-1.5 mt-4">
        {quotes.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === quoteIdx ? "bg-primary scale-125" : "bg-primary/20"
            }`}
          />
        ))}
      </div>
      <ScrollToNext targetId="picks" />
    </section>
  );
};

export default ThoughtsSection;
