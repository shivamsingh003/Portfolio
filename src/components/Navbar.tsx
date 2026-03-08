import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Stack", id: "stack" },
  { label: "Playground", id: "experiments" },
  { label: "Builds", id: "builds" },
  { label: "Game/3D", id: "play" },
  { label: "Quotes", id: "thoughts" },
  { label: "Recs", id: "picks" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const homeEl = document.getElementById("home");
      if (homeEl) {
        setPastHero(window.scrollY > homeEl.offsetTop + homeEl.offsetHeight - 100);
      }
      for (const { id } of [...navLinks].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileOpen) {
      const close = () => setMobileOpen(false);
      window.addEventListener("scroll", close, { passive: true });
      return () => window.removeEventListener("scroll", close);
    }
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col items-center gap-1">
        <div className="w-full flex items-center justify-between md:justify-center">
          <div className={`flex flex-col items-center transition-all duration-300 ${pastHero ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
            <span className="text-primary font-bold text-lg tracking-[0.2em] neon-glow animate-flicker uppercase">
              Shivam Singh
            </span>
            <span className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase hidden sm:block">
              Software Engineer
            </span>
          </div>
          <button
            className="md:hidden text-primary p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-3 md:gap-5 text-xs">
          {navLinks.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative py-1 transition-colors duration-300 hover:text-primary uppercase tracking-wider ${
                active === id ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {label}
              <span className={`absolute bottom-0 left-0 right-0 h-[2px] bg-primary neon-glow-box rounded-full transition-opacity duration-300 ${active === id ? 'opacity-100' : 'opacity-0'}`} />
            </a>
          ))}
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden flex flex-wrap justify-center gap-x-4 gap-y-2 py-2 text-xs">
            {navLinks.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className={`relative py-1 transition-colors duration-300 hover:text-primary uppercase tracking-wider ${
                  active === id ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
