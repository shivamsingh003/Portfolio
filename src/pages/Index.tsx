import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperimentsSection from "@/components/ExperimentsSection";
import BuildsSection from "@/components/BuildsSection";
import PlaySection from "@/components/PlaySection";
import ThoughtsSection from "@/components/ThoughtsSection";
import PicksSection from "@/components/PicksSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingParticles from "@/components/FloatingParticles";
import EmberParticles from "@/components/EmberParticles";
import BackgroundIcosphere from "@/components/BackgroundIcosphere";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import TicTacToe from "@/components/TicTacToe";

const SECRET_SEQ = ["ArrowUp", "ArrowUp", "ArrowUp", "ArrowDown"];

const Index = () => {
  const [easterEgg, setEasterEgg] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const seqRef = useRef<string[]>([]);

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (easterEgg) return;
    seqRef.current.push(e.key);
    if (seqRef.current.length > SECRET_SEQ.length) seqRef.current.shift();
    if (seqRef.current.length === SECRET_SEQ.length && seqRef.current.every((k, i) => k === SECRET_SEQ[i])) {
      seqRef.current = [];
      setGlitching(true);
      setTimeout(() => {
        setEasterEgg(true);
        setGlitching(false);
      }, 600);
    }
  }, [easterEgg]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <>
      {/* Glitch transition overlay */}
      {glitching && (
        <div className="fixed inset-0 z-[300] pointer-events-none animate-fade-in" style={{
          background: "hsl(183 100% 50% / 0.08)",
          animation: "easter-glitch 0.6s steps(4) forwards",
        }} />
      )}

      {easterEgg ? (
        <TicTacToe onExit={() => setEasterEgg(false)} />
      ) : (
        <div className={`holo-bg min-h-screen relative transition-opacity duration-500 ${glitching ? "opacity-0" : "opacity-100"}`}>
          <ScrollProgressBar />
          <FloatingParticles />
          <EmberParticles />
          <BackgroundIcosphere />
          <div className="relative z-10">
            <Navbar />
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperimentsSection />
            <BuildsSection />
            <PlaySection />
            <ThoughtsSection />
            <PicksSection />
            <ContactSection />
            <Footer />
          </div>
        </div>
      )}
    </>
  );
};

export default Index;
