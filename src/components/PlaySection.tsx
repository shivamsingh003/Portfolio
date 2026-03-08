import { Gamepad2, Box, FlaskConical, Clock } from "lucide-react";
import { useState } from "react";
import ScrollToNext from "./ScrollToNext";

const containers = [
  {
    title: "Games",
    icon: Gamepad2,
    shapes: (
      <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" viewBox="0 0 200 200">
        <rect x="70" y="60" width="60" height="60" rx="4" fill="none" stroke="hsl(183 100% 50%)" strokeWidth="0.8" opacity="0.3" className="animate-morph" />
        <circle cx="100" cy="130" r="8" fill="none" stroke="hsl(270 100% 65%)" strokeWidth="0.5" opacity="0.2" className="animate-pulse" />
      </svg>
    ),
  },
  {
    title: "3D",
    icon: Box,
    shapes: (
      <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" viewBox="0 0 200 200">
        <polygon points="100,40 150,100 100,160 50,100" fill="none" stroke="hsl(183 100% 50%)" strokeWidth="0.6" opacity="0.25" className="animate-spin-slow" style={{ transformOrigin: '100px 100px' }} />
        <circle cx="100" cy="100" r="30" fill="none" stroke="hsl(270 100% 65%)" strokeWidth="0.4" opacity="0.15" strokeDasharray="3 6" />
      </svg>
    ),
  },
  {
    title: "Experiments",
    icon: FlaskConical,
    shapes: (
      <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" viewBox="0 0 200 200">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={100 + 35 * Math.cos((deg * Math.PI) / 180)}
            cy={100 + 35 * Math.sin((deg * Math.PI) / 180)}
            r="4" fill="none" stroke="hsl(183 100% 50%)" strokeWidth="0.5" opacity="0.3"
          />
        ))}
      </svg>
    ),
  },
];

const PlaySection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="play" className="min-h-screen flex flex-col justify-center py-16 px-4 cursor-gamepad">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-primary neon-glow mb-4 uppercase tracking-[0.2em]">
        Play
      </h2>
      <p className="text-center text-muted-foreground text-sm mb-14">Gaming, 3D & creative interests</p>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
        {containers.map(({ title, icon: Icon, shapes }, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={title}
              className="glass-card rounded-xl h-52 flex flex-col items-center justify-center gap-4 relative overflow-hidden group cursor-default transition-all duration-500"
              style={{
                transform: isHovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="absolute inset-0 bg-muted/30 backdrop-blur-lg" />
              {shapes}

              {/* Default content */}
              <div className={`relative z-10 flex flex-col items-center gap-3 transition-all duration-300 ${isHovered ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
                <Icon
                  size={28}
                  className={`transition-all duration-500 ${isHovered ? 'text-primary scale-110' : 'text-primary/50'}`}
                />
                <span className="text-foreground font-semibold text-sm">{title}</span>
                <span className="text-primary/40 text-[10px] uppercase tracking-[0.2em]">Content Unlocking Soon</span>
              </div>

              {/* Hover tooltip overlay */}
              <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 z-20 transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                    <Clock size={20} className="text-primary animate-spin-slow" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary/80 animate-ping" />
                </div>
                <span className="text-primary font-mono text-xs tracking-[0.15em] uppercase font-semibold">
                  Dropping soon
                </span>
                <div className="flex gap-1">
                  {[0, 1, 2].map((j) => (
                    <span key={j} className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" style={{ animationDelay: `${j * 200}ms` }} />
                  ))}
                </div>
              </div>

              <div className={`absolute inset-0 transition-opacity duration-300 border rounded-xl ${isHovered ? 'opacity-100 border-primary/20 neon-glow-box' : 'opacity-0 border-primary/15'}`} />
            </div>
          );
        })}
      </div>
      <ScrollToNext targetId="thoughts" />
    </section>
  );
};

export default PlaySection;
