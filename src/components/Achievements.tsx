"use client";

import { Award, Trophy, Code, Target } from "lucide-react";

interface Achievement {
  title: string;
  metric: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
}

const achievements: Achievement[] = [
  {
    title: "Competitive Programming",
    metric: "200+ Solved",
    description: "Successfully resolved algorithmic coding challenges across LeetCode, CodeChef, and HackerRank (focused on DP, trees, graphs).",
    icon: <Code className="w-5 h-5 text-cyber-cyan" />,
    colorClass: "group-hover:border-cyber-cyan/30 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
  },
  {
    title: "Hackathon Finalist",
    metric: "College CodeQuest",
    description: "Led a team of 4 to design an automated crop monitoring system, securing a top-5 finish in the college's annual hackathon.",
    icon: <Trophy className="w-5 h-5 text-cyber-purple" />,
    colorClass: "group-hover:border-cyber-purple/30 group-hover:shadow-[0_0_20px_rgba(189,0,255,0.1)]"
  },
  {
    title: "Academic Honor",
    metric: "Top Decile Batch",
    description: "Ranked in the top tier of the B.Tech Computer Science (AI & ML) cohort, maintaining a CGPA of 7.5/10.",
    icon: <Award className="w-5 h-5 text-cyber-pink" />,
    colorClass: "group-hover:border-cyber-pink/30 group-hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]"
  },
  {
    title: "Global Certification",
    metric: "NPTEL Gold",
    description: "Achieved elite gold category certification in core Artificial Intelligence courses (placeholder/subject to NPTEL/AWS results).",
    icon: <Target className="w-5 h-5 text-emerald-400" />,
    colorClass: "group-hover:border-emerald-400/30 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.1)]"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-zinc-950/20">
      {/* Background Glow */}
      <div className="absolute right-0 bottom-[10%] w-[35vw] h-[35vw] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-purple font-semibold text-sm uppercase tracking-widest">
            <Trophy className="w-4 h-4" />
            Achievements
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Key Honors & <span className="text-cyber-gradient bg-clip-text text-transparent">Recognitions</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan rounded-full mt-2"></div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className={`group glass-panel p-6 rounded-2xl border border-white/5 transition-all duration-300 flex flex-col justify-between min-h-[220px] ${ach.colorClass} hover:-translate-y-0.5`}
            >
              {/* Header Icon & Metric */}
              <div className="flex items-start justify-between border-b border-white/5 pb-3">
                <div className="p-2.5 rounded-xl bg-white/5">
                  {ach.icon}
                </div>
                <span className="text-sm font-extrabold text-white tracking-wide mt-1">
                  {ach.metric}
                </span>
              </div>

              {/* Text details */}
              <div className="flex flex-col gap-2 mt-4 flex-1">
                <h3 className="text-base font-bold text-white tracking-wide">
                  {ach.title}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
