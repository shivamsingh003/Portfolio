import { useState, useEffect } from "react";

const ScrollProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-transparent pointer-events-none">
      <div
        className="h-full transition-[width] duration-100 ease-out"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, hsl(183 100% 50% / 0.6), hsl(270 100% 65% / 0.8))",
          boxShadow: "0 0 8px hsl(183 100% 50% / 0.4), 0 0 2px hsl(183 100% 50% / 0.6)",
        }}
      />
      {/* Glowing dot at the end */}
      <div
        className="absolute top-[-2px] w-[6px] h-[6px] rounded-full transition-[left] duration-100 ease-out"
        style={{
          left: `${progress}%`,
          transform: "translateX(-50%)",
          background: "hsl(183 100% 50%)",
          boxShadow: "0 0 6px hsl(183 100% 50% / 0.8), 0 0 12px hsl(183 100% 50% / 0.4)",
          opacity: progress > 0.5 ? 1 : 0,
        }}
      />
    </div>
  );
};

export default ScrollProgressBar;