"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 py-12 bg-black/80 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Credit */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <span className="text-sm font-bold tracking-wider text-white">
            KRISHNA<span className="text-cyber-cyan">.SH</span>
          </span>
          <p className="text-zinc-500 text-xs mt-1">
            &copy; {new Date().getFullYear()} Krishna Shrivastava. All rights reserved.
          </p>
        </div>

        {/* Center Text */}
        <div className="text-center">
          <p className="text-zinc-400 text-xs font-semibold tracking-wide">
            Designed & Built with <span className="text-cyber-pink">&hearts;</span> using Next.js & Tailwind CSS
          </p>
        </div>

        {/* Right Scroll-to-Top Button */}
        <div className="flex items-center">
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl border border-white/5 bg-white/5 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan/30 hover:bg-white/10 transition-all duration-300 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
            aria-label="Back to top"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
