import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ConsoleStrip from "./ConsoleStrip";
import ScrollToNext from "./ScrollToNext";

const AboutSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-16 px-4 cursor-user scroll-mt-16">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-primary neon-glow mb-4 uppercase tracking-[0.2em] chromatic-glitch-hover">
        About
      </h2>
      <p className="text-center text-muted-foreground text-sm mb-14">Who I am</p>
      <div className="max-w-2xl mx-auto holo-panel rounded-xl p-8 md:p-10 relative">
        <div
          className={`space-y-5 text-foreground/70 text-sm md:text-base leading-relaxed overflow-hidden transition-all duration-500 ${
            expanded ? "max-h-[800px]" : "max-h-24"
          }`}
        >
          <p>
            I'm a Senior Software Engineer at Capgemini working on enterprise insurance platforms using Angular and .NET.
          </p>
          <p>
            My work mainly involves developing and maintaining frontend components, migrating legacy functionality, and integrating APIs within large production systems. I regularly work with Angular features such as standalone components, signals, and NgRx while collaborating with cross-functional teams to deliver features sprint by sprint.
          </p>
          <p>
            Beyond enterprise development, I enjoy experimenting with modern frontend interactions and exploring creative tools like Blender, Unity, and Unreal Engine. I use these as a way to understand how interactive systems and visual experiences can be built on the web.
          </p>
          <p className="text-foreground/50 italic">
            This portfolio is both a showcase of my engineering work and a playground for exploring modern frontend interaction patterns.
          </p>
        </div>

        {/* Fade overlay when collapsed */}
        {!expanded && (
          <div className="absolute bottom-14 left-0 right-0 h-16 bg-gradient-to-t from-background/80 to-transparent pointer-events-none rounded-b-xl" />
        )}

        {/* Expand/Collapse toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex justify-center pt-4 text-primary/50 hover:text-primary transition-colors duration-300"
          aria-label={expanded ? "Collapse" : "Expand"}
        >
          <ChevronDown
            size={20}
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Terminal console nested under About */}
      {expanded && (
        <div className="max-w-2xl mx-auto mt-10 animate-fade-in">
          <ConsoleStrip />
        </div>
      )}
      <ScrollToNext targetId="stack" />
    </section>
  );
};

export default AboutSection;
