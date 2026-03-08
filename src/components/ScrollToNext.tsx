import { ChevronDown } from "lucide-react";

const ScrollToNext = ({ targetId }: { targetId: string }) => (
  <div className="flex justify-center pt-10 pb-2 cursor-s-resize">
    <a
      href={`#${targetId}`}
      className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 animate-bounce-down"
      aria-label={`Scroll to ${targetId}`}
    >
      <ChevronDown size={18} />
    </a>
  </div>
);

export default ScrollToNext;
