import { useState, useEffect } from "react";

const lines = [
  "> initializing portfolio...",
  "> loading modules...",
  "> stack detected: Angular / .NET",
  "> creative modules detected: Blender / Unity",
  "> system status: operational",
];

const ConsoleStrip = () => {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const cursorIv = setInterval(() => setCursor((p) => !p), 500);
    return () => clearInterval(cursorIv);
  }, []);

  useEffect(() => {
    if (currentLine >= lines.length) return;

    const line = lines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => setCurrentChar((p) => p + 1), 30 + Math.random() * 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setVisibleLines((p) => [...p, line]);
        setCurrentLine((p) => p + 1);
        setCurrentChar(0);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar]);

  const typingText = currentLine < lines.length ? lines[currentLine].slice(0, currentChar) : "";

  return (
    <div className="w-full border-y border-border/40 bg-card/50 backdrop-blur-sm cursor-terminal">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="font-mono text-xs space-y-1">
          {visibleLines.map((line, i) => (
            <div key={i} className={`${line.includes("operational") ? "text-primary" : "text-muted-foreground"} transition-opacity`}>
              {line}
              {line.includes("operational") && (
                <span className="inline-block w-2 h-2 rounded-full bg-primary ml-2 animate-pulse" />
              )}
            </div>
          ))}
          {currentLine < lines.length && (
            <div className="text-primary/80">
              {typingText}
              <span className={`${cursor ? "opacity-100" : "opacity-0"} text-primary transition-opacity`}>█</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsoleStrip;
