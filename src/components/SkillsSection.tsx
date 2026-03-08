import { useState, useRef, useEffect } from "react";
import ScrollToNext from "./ScrollToNext";

const skills = [
  { name: "Angular", category: "frontend", hint: "Reactive UI architecture" },
  { name: "TypeScript", category: "frontend", hint: "Type-safe development" },
  { name: "C#", category: "backend", hint: "Enterprise-grade logic" },
  { name: "ASP.NET Core", category: "backend", hint: "Scalable web APIs" },
  { name: "SQL", category: "backend", hint: "Relational data mastery" },
  { name: "Entity Framework", category: "backend", hint: "ORM-driven persistence" },
  { name: "NgRx", category: "frontend", hint: "State management at scale" },
  { name: "Git", category: "tools", hint: "Version control workflow" },
  { name: "Docker", category: "tools", hint: "Containerized deployments" },
  { name: "Azure", category: "tools", hint: "Cloud infrastructure" },
  { name: "Unity", category: "creative", hint: "Interactive game worlds" },
  { name: "Blender", category: "creative", hint: "3D exploration" },
  { name: "Unreal Engine", category: "creative", hint: "Cinematic game engine" },
];

const categoryColors: Record<string, string> = {
  frontend: "hsl(183 100% 50%)",
  backend: "hsl(270 100% 65%)",
  tools: "hsl(220 100% 60%)",
  creative: "hsl(330 100% 60%)",
};

const connections: [number, number][] = [
  [0, 1], [0, 6], [1, 6],
  [2, 3], [2, 5], [3, 4], [3, 5],
  [7, 8], [8, 9],
  [10, 11], [10, 12], [11, 12],
];

// Desktop positions (percentage-based)
const desktopPositions = [
  { x: 12, y: 15 }, { x: 42, y: 8 }, { x: 75, y: 12 },
  { x: 8, y: 42 }, { x: 38, y: 38 }, { x: 65, y: 35 },
  { x: 25, y: 65 }, { x: 55, y: 60 }, { x: 82, y: 55 },
  { x: 15, y: 85 }, { x: 45, y: 82 }, { x: 72, y: 78 },
  { x: 90, y: 85 },
];

// Mobile positions — tighter grid, avoid edge overflow
const mobilePositions = [
  { x: 20, y: 8 },  { x: 55, y: 5 },  { x: 80, y: 10 },
  { x: 15, y: 25 }, { x: 50, y: 22 }, { x: 80, y: 28 },
  { x: 20, y: 42 }, { x: 55, y: 40 }, { x: 82, y: 45 },
  { x: 15, y: 60 }, { x: 50, y: 58 }, { x: 80, y: 62 },
  { x: 45, y: 78 },
];

const SkillsSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || isMobile) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  const positions = isMobile ? mobilePositions : desktopPositions;

  return (
    <section ref={sectionRef} id="stack" className="py-10 pb-16 px-4 cursor-target scroll-mt-16">
      <h2 className="text-xl md:text-2xl font-bold text-center text-primary neon-glow mb-3 uppercase tracking-[0.2em]">
        Stack
      </h2>
      <p className="text-center text-muted-foreground text-xs mb-8">Technologies I work with</p>

      <div
        ref={containerRef}
        className="max-w-3xl mx-auto relative"
        style={{ height: isMobile ? 300 : 380 }}
        onMouseMove={handleMouseMove}
      >
        {/* Connection lines SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {connections.map(([a, b], i) => {
            const pa = positions[a];
            const pb = positions[b];
            const isActive = hoveredIdx === a || hoveredIdx === b;
            return (
              <line
                key={i}
                x1={`${pa.x}%`} y1={`${pa.y}%`}
                x2={`${pb.x}%`} y2={`${pb.y}%`}
                stroke="hsl(183 100% 50%)"
                strokeWidth={isActive ? "1.5" : "0.5"}
                opacity={isActive ? 0.4 : 0.06}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>

        {/* Skill cards */}
        {skills.map((skill, i) => {
          const pos = positions[i];
          const isHovered = hoveredIdx === i;
          const parallaxX = isMobile ? 0 : mousePos.x * (3 + (i % 3) * 2);
          const parallaxY = isMobile ? 0 : mousePos.y * (3 + (i % 3) * 2);
          const floatDelay = i * 0.3;
          const color = categoryColors[skill.category];

          return (
            <div
              key={skill.name}
              className={`absolute z-10 transition-all duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translate(-50%, -50%) translate(${parallaxX}px, ${parallaxY}px) ${isHovered ? 'scale(1.15) translateY(-4px)' : 'scale(1)'}`,
                transitionDelay: `${floatDelay * 0.1}s`,
                animation: visible && !isMobile ? `float-card ${4 + (i % 3)}s ease-in-out ${floatDelay}s infinite` : 'none',
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(hoveredIdx === i ? null : i)}
            >
              <div
                className={`glass-card rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 transition-all duration-300 whitespace-nowrap ${
                  isHovered ? 'neon-glow-box' : ''
                }`}
                style={{
                  borderColor: isHovered ? color : undefined,
                  boxShadow: isHovered ? `0 0 20px ${color}33, 0 0 40px ${color}11` : undefined,
                  transform: isHovered && !isMobile ? `perspective(600px) rotateX(${mousePos.y * -5}deg) rotateY(${mousePos.x * 5}deg)` : undefined,
                }}
              >
                <span className={`text-[11px] sm:text-sm font-medium transition-colors duration-300 ${isHovered ? 'text-primary' : 'text-foreground/80'}`}>
                  {skill.name}
                </span>
                {isHovered && (
                  <span className="block text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 animate-fade-in">
                    {skill.hint}
                  </span>
                )}
                <div
                  className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-40'}`}
                  style={{ backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Category legend */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mt-5">
        {Object.entries(categoryColors).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-muted-foreground text-[10px] uppercase tracking-wider">{cat}</span>
          </div>
        ))}
      </div>
      <ScrollToNext targetId="experiments" />
    </section>
  );
};

export default SkillsSection;
