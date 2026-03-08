import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown } from "lucide-react";
import WireframeSphere from "./WireframeSphere";
import ScrollToNext from "./ScrollToNext";


const GLITCH_CHARS = "▓▒░█▄▀╗╔╝╚╬═║┼┤├┴┬";

const HeroSection = () => {
  const [time, setTime] = useState({ d: 12, h: 42, m: 14, s: 36 });
  const [loaderHovered, setLoaderHovered] = useState(false);
  const [nameHovered, setNameHovered] = useState(false);
  const [progressJitter, setProgressJitter] = useState(86);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [nameGlitching, setNameGlitching] = useState(false);
  const [fragmentText, setFragmentText] = useState<string | null>(null);
  const [highlightX, setHighlightX] = useState(50);
  const glitchInterval = useRef<ReturnType<typeof setInterval>>();
  const nameRef = useRef<HTMLDivElement>(null);

  const triggerNameGlitch = useCallback(() => {
    setNameGlitching(true);
    setTimeout(() => {
      const corrupt = (s: string) =>
        s.split("").map(c => Math.random() > 0.5 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : c).join("");
      setFragmentText(corrupt("SHIVAM SINGH"));
      setTimeout(() => {
        setFragmentText(null);
        setNameGlitching(false);
      }, 100);
    }, 120);
  }, []);

  useEffect(() => {
    const schedule = () => {
      const delay = 6000 + Math.random() * 4000;
      glitchInterval.current = setTimeout(() => {
        triggerNameGlitch();
        schedule();
      }, delay);
    };
    schedule();
    return () => clearTimeout(glitchInterval.current);
  }, [triggerNameGlitch]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setTime((prev) => {
        let { d, h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        if (d < 0) { d = 30; h = 23; m = 59; s = 59; }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const jitterIv = setInterval(() => {
      setProgressJitter(85 + Math.random() * 2);
      setTimeout(() => setProgressJitter(86), 200);
    }, 3000);
    return () => clearInterval(jitterIv);
  }, []);

  const handleScroll = useCallback(() => {
    const fade = Math.max(0, 1 - window.scrollY / 600);
    setHeroOpacity(fade);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const pad = (n: number) => String(n).padStart(2, "0");
  const displayPercent = 86;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (displayPercent / 100) * circumference;

  const countdownUnits = [
    { value: pad(time.d), label: "Days" },
    { value: pad(time.h), label: "Hrs" },
    { value: pad(time.m), label: "Min" },
    { value: pad(time.s), label: "Sec" },
  ];

  return (
    <>
      {/* Part 1: Name + Designation */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-4 overflow-hidden cursor-hero">
        {/* Background scene */}
        <div style={{ opacity: heroOpacity }} className="transition-opacity duration-500">
          <WireframeSphere />
        </div>

        {/* Floating code symbols */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden hidden sm:block" style={{ opacity: heroOpacity }}>
          {["<", ">", "{", "}", "(", ")", "//", "=>", ";", "&&", "</>", "[ ]"].map((sym, i) => (
            <span
              key={i}
              className="absolute font-mono animate-float-symbol"
              style={{
                color: `hsla(183, 100%, 50%, ${0.04 + (i % 3) * 0.02})`,
                fontSize: `${12 + (i * 3) % 18}px`,
                left: `${5 + (i * 8.3) % 90}%`,
                top: `${5 + (i * 13.7) % 85}%`,
                animationDelay: `${i * 0.9}s`,
                animationDuration: `${10 + i * 1.5}s`,
                filter: 'blur(0.5px)',
              }}
            >
              {sym}
            </span>
          ))}
        </div>

        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-[5]"
          style={{
            opacity: 0.02,
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(183 100% 50% / 0.04) 2px, hsl(183 100% 50% / 0.04) 4px)',
          }}
        />

        {/* Name */}
        <div
          ref={nameRef}
          className={`relative z-10 text-center cursor-default transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          onMouseEnter={() => { setNameHovered(true); triggerNameGlitch(); }}
          onMouseLeave={() => { setNameHovered(false); setHighlightX(50); }}
          onMouseMove={(e) => {
            const rect = nameRef.current?.getBoundingClientRect();
            if (rect) setHighlightX(((e.clientX - rect.left) / rect.width) * 100);
          }}
        >
          <h1
            className={`text-4xl sm:text-7xl md:text-[110px] font-black tracking-tight leading-[0.9] transition-all duration-150 fluid-stroke-text ${
              nameGlitching ? "scanline-glitch" : ""
            } ${fragmentText ? "fragment-glitch" : ""}`}
            style={{ "--highlight-x": `${highlightX}%` } as React.CSSProperties}
          >
            {fragmentText ? (
              <>
                <span className="block">{fragmentText.slice(0, 6)}</span>
                <span className="block">{fragmentText.slice(7)}</span>
              </>
            ) : (
              <>
                <span className="block">SHIVAM</span>
                <span className="block">SINGH</span>
              </>
            )}
          </h1>
          <div
            className="absolute inset-0 pointer-events-none animate-scanline-sweep"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, hsl(183 100% 50% / 0.04) 50%, transparent 100%)',
              height: '6px',
            }}
          />
        </div>

        <p className={`text-muted-foreground text-xs sm:text-sm md:text-base mt-4 text-center tracking-[0.3em] uppercase relative z-10 transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Software Engineer
        </p>

        {/* Decorative bar */}
        <div className={`mt-6 w-20 h-[2px] rounded-full bg-primary/30 relative z-10 transition-all duration-700 delay-300 ${loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`} />

        <ScrollToNext targetId="status" />
      </section>

      {/* Part 2: Loader + Progress + Countdown */}
      <section id="status" className="min-h-screen flex flex-col items-center justify-center relative px-4 overflow-hidden cursor-hero scroll-mt-0">
        <div className={`flex flex-col items-center gap-3 relative z-10 transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div
            className="relative w-24 h-24 sm:w-28 sm:h-28 cursor-default group"
            onMouseEnter={() => setLoaderHovered(true)}
            onMouseLeave={() => setLoaderHovered(false)}
          >
            <svg className="absolute inset-0 w-full h-full animate-holo-spin-reverse" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="57" fill="none" stroke="hsl(183 100% 50%)" strokeWidth="0.5" strokeDasharray="8 12" opacity="0.15" />
            </svg>

            <svg className="w-full h-full animate-holo-spin" viewBox="0 0 120 120">
              <defs>
                <linearGradient id="holoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(183 100% 50%)" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="hsl(270 100% 65%)" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="hsl(183 100% 50%)" stopOpacity="0.9" />
                </linearGradient>
                <filter id="loaderGlow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(183 100% 50% / 0.06)" strokeWidth="2.5" />
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const x1 = 60 + 50 * Math.cos(angle);
                const y1 = 60 + 50 * Math.sin(angle);
                const x2 = 60 + 54 * Math.cos(angle);
                const y2 = 60 + 54 * Math.sin(angle);
                return (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(183 100% 50%)" strokeWidth="0.5" opacity={i < 10 ? 0.4 : 0.1} />
                );
              })}
              <circle
                cx="60" cy="60" r="54" fill="none" stroke="url(#holoGrad)" strokeWidth="2.5" strokeLinecap="round"
                strokeDasharray={circumference} strokeDashoffset={offset} filter="url(#loaderGlow)"
                transform="rotate(-90 60 60)" className="transition-all duration-300"
              />
              <circle cx="60" cy="60" r="44" fill="none" stroke="hsl(183 100% 50% / 0.08)" strokeWidth="0.5" strokeDasharray="2 6" />
              <circle cx="60" cy="60" r="38" fill="none" stroke="hsl(270 100% 65% / 0.06)" strokeWidth="0.3" />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl sm:text-3xl font-bold text-primary transition-all duration-200 ${loaderHovered ? 'scale-110' : ''}`}>
                {displayPercent}%
              </span>
            </div>

            <div className="absolute inset-0 rounded-full border border-primary/15 animate-pulse-ring" />
            <div className="absolute inset-[-6px] rounded-full border border-primary/[0.08] animate-pulse-ring" style={{ animationDelay: '1.5s' }} />
            <div className="absolute inset-0 rounded-full animate-flicker opacity-0 group-hover:opacity-100 transition-opacity" style={{ boxShadow: '0 0 60px hsl(183 100% 50% / 0.15)' }} />
          </div>

          <p className="text-muted-foreground text-xs sm:text-sm tracking-wide">
            Portfolio Build In Progress
          </p>

          {/* Progress bar */}
          <div className="w-48 sm:w-64 h-1.5 rounded-full bg-muted/50 overflow-hidden relative">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${progressJitter}%`,
                background: 'linear-gradient(90deg, hsl(183 100% 50% / 0.2), hsl(183 100% 50% / 0.9), hsl(270 100% 65% / 0.7), hsl(183 100% 50% / 0.2))',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s linear infinite',
              }}
            />
            <div className="absolute inset-0 animate-flicker" style={{
              background: 'linear-gradient(90deg, transparent 40%, hsl(183 100% 50% / 0.15) 42%, transparent 44%)',
            }} />
          </div>

          {/* Countdown */}
          <div className="flex flex-col items-center gap-2 mt-3">
            <span className="text-muted-foreground text-[10px] sm:text-xs tracking-[0.3em] uppercase">Next Update In</span>
            <div className="flex items-center gap-1.5 sm:gap-2 font-mono countdown-digit">
              {countdownUnits.map((unit, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  {i > 0 && <span className="text-primary/40 animate-pulse text-base sm:text-lg">:</span>}
                  <div className="flex flex-col items-center gap-1">
                    <div className="glass-card px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg relative overflow-hidden">
                      <span className="text-primary neon-glow relative z-10 text-base sm:text-xl">{unit.value}</span>
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-primary/10" />
                    </div>
                    <span className="text-muted-foreground text-[8px] sm:text-[9px] uppercase tracking-widest">{unit.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ScrollToNext targetId="about" />
      </section>
    </>
  );
};

export default HeroSection;
