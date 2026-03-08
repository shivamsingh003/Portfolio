import { Lock, Wrench } from "lucide-react";
import { useState } from "react";
import ScrollToNext from "./ScrollToNext";

const builds = [
  { name: "Angular Dashboard", tag: "Frontend" },
  { name: "Multiplayer Game Prototype", tag: "Game Dev" },
  { name: "3D Asset Pipeline", tag: "Creative" },
  { name: "Dev Tooling Project", tag: "DX" },
  { name: "Game Engine Experiment", tag: "R&D" },
  { name: "Angular Dashboard", tag: "Frontend" },
  { name: "Multiplayer Game Prototype", tag: "Game Dev" },
  { name: "3D Asset Pipeline", tag: "Creative" },
  { name: "Dev Tooling Project", tag: "DX" },
  { name: "Game Engine Experiment", tag: "R&D" },
];

const BuildsSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="builds" className="min-h-screen flex flex-col justify-center py-16 px-4 cursor-hammer">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-primary neon-glow mb-4 uppercase tracking-[0.2em]">
        Builds
      </h2>
      <p className="text-center text-muted-foreground text-sm mb-14">Projects in the pipeline</p>
      <div className="overflow-visible py-4">
        <div className="flex animate-marquee gap-6" style={{ width: "max-content" }}>
          {builds.map((b, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <div
                key={i}
                className="glass-card rounded-xl w-72 h-48 shrink-0 flex items-center justify-center relative overflow-hidden group cursor-default transition-all duration-500"
                style={{
                  transform: isHovered ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Blurred fake content */}
                <div className={`absolute inset-0 p-4 flex flex-col gap-2 blur-sm opacity-30 transition-all duration-300 ${isHovered ? 'blur-md opacity-15' : ''}`}>
                  <div className="h-3 w-3/4 rounded bg-primary/20" />
                  <div className="h-3 w-1/2 rounded bg-primary/10" />
                  <div className="flex-1 rounded bg-muted/30 mt-2" />
                </div>

                {/* Default overlay */}
                <div className={`relative z-10 flex flex-col items-center gap-3 transition-all duration-300 ${isHovered ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
                  <Lock size={16} className="text-primary/60" />
                  <span className="text-primary/80 text-xs font-semibold uppercase tracking-[0.2em]">Preview Locked</span>
                  <span className="text-muted-foreground text-[10px]">{b.name}</span>
                  <span className="text-primary/30 text-[9px] uppercase tracking-widest">{b.tag}</span>
                </div>

                {/* Hover tooltip overlay */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 z-20 transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                      <Wrench size={20} className="text-primary animate-bounce" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary/80 animate-ping" />
                  </div>
                  <span className="text-primary font-mono text-xs tracking-[0.15em] uppercase font-semibold">
                    Under construction
                  </span>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((j) => (
                      <span key={j} className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" style={{ animationDelay: `${j * 200}ms` }} />
                    ))}
                  </div>
                </div>

                <div className={`absolute inset-0 transition-all duration-300 border rounded-xl ${
                  isHovered ? 'opacity-100 border-primary/25 neon-glow-box' : 'opacity-0 border-primary/20'
                }`} />
              </div>
            );
          })}
        </div>
      </div>
      <ScrollToNext targetId="play" />
    </section>
  );
};

export default BuildsSection;
