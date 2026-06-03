"use client";

import { FolderGit2, ExternalLink, Brain, Layers, Globe, Database } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

interface Project {
  title: string;
  category: string;
  role: string;
  icon: React.ReactNode;
  description: string;
  achievement?: string;
  tech: string[];
  github: string;
  demo?: string;
  glowClass: string;
}

const projects: Project[] = [
  {
    title: "Crop Recommendation System",
    category: "Machine Learning / AI",
    role: "Lead AI/ML Developer",
    icon: <Brain className="w-5 h-5 text-cyber-cyan" />,
    description: "Designed and deployed an intelligent agro-tech system that analyzes soil composition (Nitrogen, Phosphorus, Potassium) and weather metrics to predict optimal crop cultivation. Relational databases were utilized to store historical soil logs.",
    achievement: "Engineered the predictive pipeline to deliver 98% classification accuracy for targeted farming.",
    tech: ["Python", "Scikit-Learn", "Flask", "Pandas", "NumPy", "SQL"],
    github: "https://github.com",
    demo: "https://example.com",
    glowClass: "group-hover:border-cyber-cyan/30 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]"
  },
  {
    title: "Student Management Dashboard",
    category: "Full Stack",
    role: "Full Stack Developer",
    icon: <Layers className="w-5 h-5 text-cyber-purple" />,
    description: "Developed an administration portal featuring complete secure CRUD functionalities, real-time database state sync, and responsive data tables.",
    achievement: "Optimized query execution and structured MySQL relational schemas to ensure quick response times for student data retrieval.",
    tech: ["Java", "React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    github: "https://github.com",
    glowClass: "group-hover:border-cyber-purple/30 group-hover:shadow-[0_0_20px_rgba(189,0,255,0.15)]"
  },
  {
    title: "Next-Gen Cyber Portfolio",
    category: "Frontend / UI-UX",
    role: "UI/UX & Frontend Engineer",
    icon: <Globe className="w-5 h-5 text-cyber-pink" />,
    description: "Built a highly interactive, fluid, dark-themed developer portfolio featuring modular components, dynamic project filtering, and smooth UI animations.",
    achievement: "Achieved a 100% Performance score on Google Lighthouse via automated asset optimization.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://example.com",
    glowClass: "group-hover:border-cyber-pink/30 group-hover:shadow-[0_0_20px_rgba(255,0,127,0.15)]"
  },
  {
    title: "Automated Database Utilities & ETL Pipelines",
    category: "Backend & Data Engineering",
    role: "Backend & Data Engineer",
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    description: "Programmed a suite of customized structural database scripts designed for automation pipelines, scheduled data parsing, and clean structural ETL migrations.",
    tech: ["Python", "SQL", "PostgreSQL", "Pandas"],
    github: "https://github.com",
    glowClass: "group-hover:border-emerald-400/30 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.15)]"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute left-0 bottom-[10%] w-[35vw] h-[35vw] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <FolderGit2 className="w-4 h-4" />
            Projects
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Featured <span className="text-cyber-gradient bg-clip-text text-transparent">Engineering Works</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group glass-panel p-8 rounded-2xl border border-white/5 transition-all duration-300 flex flex-col justify-between min-h-[380px] relative ${project.glowClass} hover:-translate-y-0.5`}
            >
              {/* Card Contents */}
              <div className="flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5">
                      {project.icon}
                    </div>
                    <div>
                      <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase">
                        {project.category}
                      </span>
                      <h3 className="text-lg font-bold text-white tracking-wide mt-0.5 group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-[10px] font-semibold text-cyber-cyan font-mono block">
                        Role: {project.role}
                      </span>
                    </div>
                  </div>
                  
                  {/* Action Icons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                      aria-label="View Source on GitHub"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                        aria-label="View Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                  {project.description}
                </p>

                {/* Key Achievement */}
                {project.achievement && (
                  <div className="p-3.5 rounded-xl bg-cyber-cyan/5 border border-cyber-cyan/15 text-cyber-cyan text-xs font-semibold leading-relaxed">
                    🌟 <strong>Achievement:</strong> {project.achievement}
                  </div>
                )}
              </div>

              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-zinc-300 hover:border-white/10 transition-all duration-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
