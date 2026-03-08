import { useState, useRef } from "react";
import { Activity, Layers, BarChart3, ToggleLeft, Loader2, Rocket } from "lucide-react";
import ScrollToNext from "./ScrollToNext";

const experiments = [
  {
    title: "AI Code Assistant",
    desc: "AI-powered code generation & refactoring",
    icon: Activity,
    hint: "// write unit tests",
    anim: "stream",
  },
  {
    title: "NgRx State Visualizer",
    desc: "Real-time state tree visualization",
    icon: Layers,
    hint: "state: { count: 42 }",
    anim: "state-tree",
  },
  {
    title: "RxJS Stream Playground",
    desc: "Interactive observable pipelines",
    icon: Activity,
    hint: "stream$ → map → filter",
    anim: "stream",
  },
  {
    title: "Loader Animation Gallery",
    desc: "Creative loading states",
    icon: Loader2,
    hint: "loading: true",
    anim: "loader",
  },
  {
    title: "API Retry Simulator",
    desc: "Exponential backoff patterns",
    icon: BarChart3,
    hint: "retry: 3 | delay: 2^n",
    anim: "retry",
  },
  {
    title: "Angular Animation Lab",
    desc: "Complex transition experiments",
    icon: ToggleLeft,
    hint: "trigger: fadeSlide",
    anim: "toggle",
  },
];

const MiniAnimation = ({ type, active }: { type: string; active: boolean }) => {
  if (type === "state-tree") {
    return (
      <div className="flex items-end gap-1 h-6">
        {[3, 5, 2, 4, 6].map((h, i) => (
          <div
            key={i}
            className="w-1 rounded-full bg-primary/40 transition-all duration-500"
            style={{
              height: active ? `${h * 4}px` : '4px',
              transitionDelay: `${i * 60}ms`,
            }}
          />
        ))}
      </div>
    );
  }
  if (type === "stream") {
    return (
      <div className="flex gap-1.5 h-4 items-center overflow-hidden w-16">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full bg-primary/60 transition-all duration-300 ${active ? 'animate-pulse' : ''}`}
            style={{ animationDelay: `${i * 150}ms`, opacity: active ? 1 : 0.3 }}
          />
        ))}
      </div>
    );
  }
  if (type === "loader") {
    return (
      <div className={`w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full ${active ? 'animate-spin' : ''}`} />
    );
  }
  if (type === "retry") {
    return (
      <div className="flex items-end gap-0.5 h-5">
        {[1, 2, 4].map((h, i) => (
          <div
            key={i}
            className="w-1.5 rounded-sm bg-primary/50 transition-all duration-500"
            style={{ height: active ? `${h * 5}px` : '3px', transitionDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    );
  }
  // toggle
  return (
    <div className={`w-8 h-4 rounded-full border border-primary/30 relative transition-all duration-300 ${active ? 'bg-primary/20' : ''}`}>
      <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-primary/60 transition-all duration-300 ${active ? 'left-4' : 'left-0.5'}`} />
    </div>
  );
};

const ExperimentsSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [revealedIdx, setRevealedIdx] = useState<number | null>(null);
  const revealTimer = useRef<ReturnType<typeof setTimeout>>();

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    clearTimeout(revealTimer.current);
    revealTimer.current = setTimeout(() => setRevealedIdx(idx), 400);
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
    clearTimeout(revealTimer.current);
    setRevealedIdx(null);
  };

  return (
    <section id="experiments" className="py-10 px-4 cursor-lab scroll-mt-16">
      <h2 className="text-xl md:text-2xl font-bold text-center text-primary neon-glow mb-3 uppercase tracking-[0.2em]">
        Playground
      </h2>
      <p className="text-center text-muted-foreground text-xs mb-8">Engineering demos & technical explorations</p>
      <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {experiments.map((exp, idx) => {
          const Icon = exp.icon;
          const isHovered = hoveredIdx === idx;
          const isRevealed = revealedIdx === idx;
          return (
            <div
              key={exp.title}
              className="holo-panel rounded-lg p-4 flex flex-col gap-2 transition-all duration-300 group cursor-lab relative overflow-hidden"
              style={{
                transform: isHovered ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={handleMouseLeave}
            >
              {/* Card content */}
              <div className={`transition-all duration-300 ${isRevealed ? 'blur-sm scale-95 opacity-30' : ''}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg glass-card flex items-center justify-center">
                      <Icon size={14} className={`transition-all duration-300 ${isHovered ? 'text-primary' : 'text-primary/60'}`} />
                    </div>
                    <h3 className="text-foreground font-semibold text-sm">{exp.title}</h3>
                  </div>
                  <MiniAnimation type={exp.anim} active={isHovered} />
                </div>
                <p className="text-muted-foreground text-xs mt-3">{exp.desc}</p>
                <div className="mt-auto pt-3 border-t border-border/20">
                  <code className={`text-[10px] font-mono transition-colors duration-300 ${isHovered ? 'text-primary/70' : 'text-primary/30'}`}>
                    {exp.hint}
                  </code>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className={`w-2 h-2 rounded-full transition-all duration-300 ${isHovered ? 'bg-primary animate-pulse' : 'bg-primary/40'}`} />
                  <span className="text-primary/60 text-[10px] uppercase tracking-widest">Interactive</span>
                </div>
              </div>

              {/* Hover overlay - delayed reveal */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-all duration-300 z-10 ${
                  isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
                }`}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                    <Rocket size={20} className="text-primary animate-bounce" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary/80 animate-ping" />
                </div>
                <span className="text-primary font-mono text-xs tracking-[0.15em] uppercase font-semibold">
                  To be integrated soon
                </span>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse"
                      style={{ animationDelay: `${i * 200}ms` }}
                    />
                  ))}
                </div>
              </div>

              {/* Glowing border on hover */}
              <div
                className={`absolute inset-0 rounded-xl border transition-all duration-500 pointer-events-none ${
                  isHovered ? 'border-primary/40 shadow-[0_0_25px_hsl(183_100%_50%/0.15),inset_0_0_25px_hsl(183_100%_50%/0.05)]' : 'border-transparent'
                }`}
              />
            </div>
          );
        })}
      </div>
      <ScrollToNext targetId="builds" />
    </section>
  );
};

export default ExperimentsSection;
