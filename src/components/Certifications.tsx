"use client";

import { ShieldCheck, Calendar, ExternalLink, Award } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  verificationLink?: string;
  colorClass: string;
}

const certificationsList: Certification[] = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online & DeepLearning.AI",
    date: "Dec 2024",
    verificationLink: "https://coursera.org",
    colorClass: "hover:border-cyber-cyan/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.08)]",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "Expected Completion 2026",
    colorClass: "hover:border-cyber-purple/30 hover:shadow-[0_0_20px_rgba(189,0,255,0.08)]",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Expected Completion 2026",
    colorClass: "hover:border-cyber-pink/30 hover:shadow-[0_0_20px_rgba(255,0,127,0.08)]",
  },
  {
    title: "Full-Stack Web Development Bootcamp",
    issuer: "Verified Internship Program",
    date: "Nov 2024",
    colorClass: "hover:border-emerald-400/30 hover:shadow-[0_0_20px_rgba(52,211,153,0.08)]",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute left-[10%] bottom-[15%] w-[30vw] h-[30vw] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <Award className="w-4 h-4" />
            Certifications
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Professional <span className="text-cyber-gradient bg-clip-text text-transparent">Credentials</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificationsList.map((cert) => (
            <div
              key={cert.title}
              className={`group glass-panel p-6 rounded-2xl border border-white/5 transition-all duration-300 flex items-start gap-4 ${cert.colorClass} hover:-translate-y-0.5`}
            >
              {/* Badge Icon */}
              <div className="p-3 rounded-xl bg-white/5 text-cyber-cyan group-hover:text-cyber-purple transition-all duration-300 shrink-0">
                <ShieldCheck className="w-6 h-6 animate-pulse" style={{ animationDuration: '3s' }} />
              </div>

              {/* Title & Info */}
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white tracking-wide group-hover:text-white transition-colors">
                    {cert.title}
                  </h3>
                  {cert.verificationLink && (
                    <a
                      href={cert.verificationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                      aria-label="Verify Certificate"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <span className="text-cyber-cyan text-xs font-semibold">
                  {cert.issuer}
                </span>
                <div className="flex items-center gap-1.5 text-zinc-500 text-xs mt-1 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-cyber-purple" />
                  {cert.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
