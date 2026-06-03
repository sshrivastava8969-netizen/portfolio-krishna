"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setStatus("loading");

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-zinc-950/20">
      {/* Background Gradients */}
      <div className="absolute right-0 top-0 w-[30vw] h-[30vw] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 w-[30vw] h-[30vw] rounded-full bg-cyber-cyan/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <div className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm uppercase tracking-widest">
            <Mail className="w-4 h-4" />
            Contact
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Get in <span className="text-cyber-gradient bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full mt-2"></div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-white tracking-wide">
                Let's discuss your next project
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                I am looking for internship opportunities starting in 2026. If you have any projects that match my skill set, or just want to connect, feel free to drop a message!
              </p>

              {/* Information widgets */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5">
                  <div className="p-2.5 rounded-lg bg-cyber-cyan/10 text-cyber-cyan">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Email Me</span>
                    <a href="mailto:sshrivastava8969@gmail.com" className="text-white hover:text-cyber-cyan transition-colors text-sm font-semibold">
                      sshrivastava8969@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5">
                  <div className="p-2.5 rounded-lg bg-cyber-purple/10 text-cyber-purple">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Location</span>
                    <span className="text-white text-sm font-semibold">Bhopal, MP, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Connect Widgets */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Social Connect</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/5 text-zinc-300 hover:text-cyber-cyan hover:border-cyber-cyan/30 transition-all duration-300 text-xs font-semibold"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/5 text-zinc-300 hover:text-cyber-purple hover:border-cyber-purple/30 transition-all duration-300 text-xs font-semibold"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col gap-5">
              
              {/* Form Input: Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Name <span className="text-cyber-pink">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-zinc-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all text-sm font-medium"
                />
              </div>

              {/* Form Input: Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Email Address <span className="text-cyber-pink">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="johndoe@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-zinc-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all text-sm font-medium"
                />
              </div>

              {/* Form Input: Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Collaboration Opportunities"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-zinc-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all text-sm font-medium"
                />
              </div>

              {/* Form Input: Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Message <span className="text-cyber-pink">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Krishna, I would like to discuss..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-zinc-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all text-sm font-medium resize-none"
                />
              </div>

              {/* Status Alert Panels */}
              {status === "success" && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  Message sent successfully! I will get back to you shortly.
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-cyber-pink/10 border border-cyber-pink/20 text-cyber-pink text-xs font-semibold">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  {errorMsg}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
              >
                {status === "loading" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
