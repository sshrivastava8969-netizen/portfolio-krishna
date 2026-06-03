"use client";

import { Mail, ArrowDown, Sparkles, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-28 pb-12 overflow-hidden"
    >
      {/* Background cyber glowing details */}
      <div className="absolute top-[35%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[35rem] h-[35rem] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 animate-hero-fade-up opacity-0">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-cyber-cyan uppercase shadow-[0_0_15px_rgba(0,240,255,0.05)]">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            Open for Internships 2026
          </div>

          {/* Heading Name */}
          <div className="flex flex-col gap-2">
            <span className="text-zinc-400 text-lg font-semibold tracking-wide">Hello, I am</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              <span className="text-white">Krishna </span>
              <span className="text-cyber-gradient bg-clip-text text-transparent">Shrivastava</span>
            </h1>
          </div>

          {/* Subtitle / Program */}
          <h2 className="text-xl md:text-2xl font-bold tracking-wide text-zinc-200">
            B.Tech Computer Science Engineering (AI & ML)
          </h2>

          {/* Location & Email Info */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-zinc-400 font-medium">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyber-cyan" />
              <span>Bhopal, MP, India</span>
            </div>
            <span className="hidden sm:inline text-zinc-700">|</span>
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-cyber-purple" />
              <a href="mailto:sshrivastava8969@gmail.com" className="hover:text-cyber-cyan transition-colors">
                sshrivastava8969@gmail.com
              </a>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-base md:text-lg text-zinc-400 max-w-xl font-medium">
            <span className="text-cyber-cyan">Full Stack Developer</span>
            <span className="text-zinc-600 mx-2">|</span>
            <span className="text-cyber-purple">AI/ML Enthusiast</span>
            <span className="text-zinc-600 mx-2">|</span>
            <span className="text-cyber-pink">Problem Solver</span>
            <br />
            Engineering smart developer solutions, building scalable full-stack web applications, and designing intelligent machine learning models.
          </p>

          {/* Call To Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2">
            <a
              href="#projects"
              className="w-full sm:w-auto text-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-extrabold text-sm uppercase tracking-wider hover:opacity-90 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(189,0,255,0.5)]"
            >
              Explore Projects
            </a>
            <a
              href="https://drive.google.com" // Placeholder for download resume
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm font-semibold tracking-wider text-white uppercase flex items-center justify-center gap-2"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/5 bg-white/5 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/5 bg-white/5 text-zinc-400 hover:text-cyber-purple hover:border-cyber-purple/30 hover:shadow-[0_0_15px_rgba(189,0,255,0.1)] transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:sshrivastava8969@gmail.com"
              className="p-3 rounded-full border border-white/5 bg-white/5 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Avatar/Profile Graphic & Cyber Graphic */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center gap-6 relative mt-8 lg:mt-0 animate-hero-fade-in opacity-0">
          {/* Main Glass Orb container */}
          <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full glass-panel-neon flex items-center justify-center animate-float">
            {/* Inner Neon Lines */}
            <div className="absolute inset-4 rounded-full border border-dashed border-cyber-purple/30 animate-spin" style={{ animationDuration: '40s' }}></div>
            <div className="absolute inset-8 rounded-full border border-double border-cyber-cyan/20 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }}></div>
            
            {/* Styled Avatar Photo */}
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-cyber-cyan/30 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center z-10 relative">
              <img src="/profile.jpg" alt="Krishna Shrivastava" className="w-full h-full object-cover" />
            </div>
            
            {/* Outer Orbiting Dots */}
            <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/40 animate-ping"></div>
            <div className="absolute bottom-8 -right-2 w-6 h-6 rounded-full bg-cyber-purple/20 border border-cyber-purple/50"></div>
          </div>

          {/* Center Code Graphic Card */}
          <div className="w-full max-w-sm glass-panel p-5 rounded-2xl border border-white/5 font-mono text-xs text-zinc-400/90 leading-relaxed shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <span className="text-cyber-cyan">const</span> developer = &#123;<br />
            &nbsp;&nbsp;name: <span className="text-cyber-purple">"Krishna Shrivastava"</span>,<br />
            &nbsp;&nbsp;branch: <span className="text-cyber-purple">"CSE (AI & ML)"</span>,<br />
            &nbsp;&nbsp;skills: [<span className="text-cyber-cyan">"Python"</span>, <span className="text-cyber-cyan">"Java"</span>, <span className="text-cyber-cyan">"SQL"</span>],<br />
            &nbsp;&nbsp;focus: [<span className="text-cyber-purple">"Full Stack Web"</span>, <span className="text-cyber-purple">"Deep Learning"</span>],<br />
            &nbsp;&nbsp;cgpa: <span className="text-emerald-400">7.5</span><br />
            &#125;;
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-50% -translate-x-[50%] z-10 flex flex-col items-center gap-1.5 opacity-55 animate-bounce">
        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-cyber-cyan" />
      </div>
    </section>
  );
}
