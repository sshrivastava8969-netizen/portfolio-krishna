"use client";

import { User, Code2, Brain, Cpu, School } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Brain className="w-5 h-5 text-cyber-cyan" />,
      title: "Artificial Intelligence",
      description: "Focusing on supervised/unsupervised machine learning, deep learning, NLP, and computer vision models.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-cyber-purple" />,
      title: "Full Stack Dev",
      description: "Developing responsive frontend interfaces using Next.js/React and building robust backends with Node.js & SQL/NoSQL databases.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-cyber-pink" />,
      title: "Performance Optimization",
      description: "Structuring MySQL relational schemas and optimizing query execution to ensure high-performance applications.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute right-0 top-[20%] w-[30vw] h-[30vw] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <User className="w-4 h-4" />
            About Me
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Engineering the <span className="text-cyber-gradient bg-clip-text text-transparent">Next Generation</span> of Software
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Bio Column */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-zinc-300">
            <h3 className="text-2xl font-bold text-white tracking-wide">
              Who is Krishna?
            </h3>
            
            <p className="leading-relaxed text-zinc-300">
              As an engineering student specializing in <strong>Artificial Intelligence and Machine Learning</strong> based in Bhopal, MP, India, I build scalable web applications backed by clean data models.
            </p>

            <p className="leading-relaxed text-zinc-300">
              With an academic foundation featuring practical full-stack industry experience, a <strong>7.5 CGPA</strong>, and core proficiencies in <strong>Python, Java, and SQL</strong>, I focus on engineering smart developer solutions and optimizing application performance.
            </p>

            {/* University Details Card */}
            <div className="glass-panel-neon p-6 rounded-2xl flex gap-4 items-start mt-4">
              <School className="w-8 h-8 text-cyber-cyan shrink-0 mt-1" />
              <div>
                <h4 className="text-white font-semibold text-lg">Degree & Affiliation</h4>
                <p className="text-zinc-400 text-sm mt-1">Bachelor of Technology (B.Tech) in Computer Science & Engineering</p>
                <p className="text-cyber-cyan text-xs font-mono mt-1">Specialization: Artificial Intelligence & Machine Learning (AI & ML)</p>
                <p className="text-zinc-500 text-xs mt-1">CGPA: 7.5 / 10.0 (Expected graduation: 2027)</p>
                <p className="text-zinc-500 text-xs">Location: Bhopal, MP, India</p>
              </div>
            </div>
          </div>

          {/* Right Highlights Cards Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-white tracking-wide mb-2 lg:text-left text-center">
              Core Competencies
            </h3>
            
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="glass-panel p-6 rounded-2xl hover:border-white/10 transition-all duration-300 group flex items-start gap-4 hover:translate-x-1.5 hover:bg-white/[0.02]"
              >
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors shrink-0">
                  {highlight.icon}
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg group-hover:text-cyber-cyan transition-colors">
                    {highlight.title}
                  </h4>
                  <p className="text-zinc-400 text-sm mt-1.5 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
