"use client";

import { Cpu, Terminal, Laptop, Database, Check } from "lucide-react";

const skillCategories = [
  {
    title: "Core Languages",
    icon: <Terminal className="w-5 h-5 text-cyber-cyan" />,
    borderColor: "hover:border-cyber-cyan/30",
    shadowColor: "hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]",
    skills: ["Python", "Java", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: <Cpu className="w-5 h-5 text-cyber-purple" />,
    borderColor: "hover:border-cyber-purple/30",
    shadowColor: "hover:shadow-[0_0_20px_rgba(189,0,255,0.1)]",
    skills: [
      "Scikit-Learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "Machine Learning Algorithms",
      "NLP",
      "Deep Learning"
    ],
  },
  {
    title: "Frontend Development",
    icon: <Laptop className="w-5 h-5 text-cyber-pink" />,
    borderColor: "hover:border-cyber-pink/30",
    shadowColor: "hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Framer Motion"
    ],
  },
  {
    title: "Backend & DevOps",
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    borderColor: "hover:border-emerald-400/30",
    shadowColor: "hover:shadow-[0_0_20px_rgba(52,211,153,0.1)]",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "Django",
      "RESTful APIs",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Git / GitHub",
      "Postman",
      "VS Code",
      "Vercel"
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-zinc-950/20">
      {/* Background radial gradient */}
      <div className="absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] w-[40vw] h-[40vw] rounded-full bg-cyber-cyan/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-purple font-semibold text-sm uppercase tracking-widest">
            <Cpu className="w-4 h-4" />
            Skills
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            My Tech <span className="text-cyber-gradient bg-clip-text text-transparent">Stack & Toolkit</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan rounded-full mt-2"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`glass-panel p-8 rounded-2xl border border-white/5 transition-all duration-300 ${category.borderColor} ${category.shadowColor} flex flex-col gap-6`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <div className="p-2.5 rounded-xl bg-white/5">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-200 text-xs font-semibold text-zinc-300 hover:text-white"
                  >
                    <Check className="w-3.5 h-3.5 text-cyber-cyan" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
