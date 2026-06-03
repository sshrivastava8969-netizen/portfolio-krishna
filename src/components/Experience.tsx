"use client";

import { Briefcase, Calendar } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Full-Stack Web Development Intern",
    company: "Verified Corporate Internship Program",
    duration: "Hands-on Training / Corporate Internship",
    description: [
      "Obtained hands-on corporate training engineering robust web architectures.",
      "Built clean, intuitive front-end user workflows and interfaces.",
      "Developed and linked back-end databases (SQL/NoSQL) with front-end states seamlessly."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MySQL", "JavaScript", "Database Integration"]
  },
  {
    role: "Lead Software Coordinator",
    company: "College Coding & Development Club",
    duration: "Aug 2024 - Present",
    description: [
      "Organizing coding bootcamps and workshops on data structures and algorithms for 150+ student members.",
      "Leading the design and development of internal club web portals using Next.js and SQL.",
      "Mentoring junior batch students in Python and Java programming basics."
    ],
    skills: ["Python", "Java", "Next.js", "Algorithms", "Mentorship"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-0 top-[20%] w-[30vw] h-[30vw] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <Briefcase className="w-4 h-4" />
            Experience
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Work <span className="text-cyber-gradient bg-clip-text text-transparent">History & Internship</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Experience List */}
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.role}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.02)] transition-all duration-300 flex flex-col md:flex-row md:items-start justify-between gap-6 hover:-translate-y-0.5"
            >
              {/* Left Column: Role Details */}
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {exp.role}
                  </h3>
                  <p className="text-cyber-cyan text-sm font-semibold mt-0.5">
                    {exp.company}
                  </p>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-xs mt-1.5 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-cyber-purple" />
                    {exp.duration}
                  </div>
                </div>

                <ul className="flex flex-col gap-2 list-disc list-outside ml-4 text-zinc-400 text-sm leading-relaxed">
                  {exp.description.map((desc, dIndex) => (
                    <li key={dIndex}>{desc}</li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Skill Badges */}
              <div className="flex flex-wrap md:flex-col items-start gap-2 shrink-0 md:max-w-[180px]">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-1">
                  Skills Applied
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
