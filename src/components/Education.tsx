"use client";

import { GraduationCap, Calendar, Award, School } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  performance: string;
  details: string[];
}

const educationList: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech) - Computer Science Engineering (AI & ML)",
    institution: "Affiliated Engineering College",
    duration: "2023 - Present",
    performance: "Cumulative CGPA: 7.5 / 10.0",
    details: [
      "Specializing in Artificial Intelligence and Machine Learning theories.",
      "Core coursework: Algorithms Design, Relational Database Systems, Machine Learning Foundations.",
      "Building practical projects combining full stack interfaces with data pipelines."
    ]
  },
  {
    degree: "Class 12th (Science PCM)",
    institution: "Senior Secondary School",
    duration: "2021 - 2023",
    performance: "Percentage: 60.0%",
    details: [
      "Stream: Physics, Chemistry, Mathematics (PCM) and Computer Science.",
      "Developed basic logical problem solving and foundational statistics."
    ]
  },
  {
    degree: "Class 11th (Science PCM)",
    institution: "Senior Secondary School",
    duration: "2020 - 2021",
    performance: "Percentage: 65.0%",
    details: [
      "Stream: Physics, Chemistry, Mathematics (PCM) and Computer Science.",
      "Introduced to structural computer programming constructs."
    ]
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-zinc-950/20">
      {/* Background Gradients */}
      <div className="absolute right-0 top-1/4 w-[35vw] h-[35vw] rounded-full bg-cyber-cyan/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-20">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <GraduationCap className="w-4 h-4" />
            Education
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Academic <span className="text-cyber-gradient bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line helper */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink/20 -translate-x-[50%] hidden md:block"></div>

          <div className="flex flex-col gap-12">
            {educationList.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={edu.degree}
                  className={`flex flex-col md:flex-row items-stretch gap-8 relative`}
                >
                  {/* Timeline Center Dot (Desktop only) */}
                  <div className="absolute left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-cyber-cyan bg-black z-20 shadow-[0_0_10px_rgba(0,240,255,0.8)] hidden md:block"></div>

                  {/* Left Side spacer/panel */}
                  <div className={`w-full md:w-1/2 ${isEven ? "md:order-1 md:text-right" : "md:order-2 text-left"}`}>
                    <div
                      className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 relative"
                    >
                      {/* Degree Title */}
                      <h3 className="text-lg font-bold text-white tracking-wide flex items-center md:justify-end gap-2">
                        {edu.degree}
                      </h3>

                      {/* Institution */}
                      <span className="text-cyber-cyan text-xs font-semibold mt-1.5 flex items-center md:justify-end gap-1.5">
                        <School className="w-3.5 h-3.5" />
                        {edu.institution}
                      </span>

                      {/* Date & Performance info */}
                      <div className="flex flex-wrap items-center md:justify-end gap-3 mt-3 text-xs font-bold text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-cyber-purple" />
                          {edu.duration}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                          <Award className="w-3 h-3 text-emerald-400" />
                          {edu.performance}
                        </span>
                      </div>

                      {/* Timeline Bullet Detail points */}
                      <ul className="mt-4 flex flex-col gap-2 list-inside list-disc text-left text-zinc-400 text-xs leading-relaxed md:justify-end">
                        {edu.details.map((detail, idx) => (
                          <li key={idx} className={`${isEven ? "md:text-right" : "text-left"}`}>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right side filler */}
                  <div className="w-full md:w-1/2 md:order-2 hidden md:block"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
