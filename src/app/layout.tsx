import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishna Shrivastava | Portfolio | Full Stack Developer & AI/ML Enthusiast",
  description: "Personal portfolio of Krishna Shrivastava, B.Tech Computer Science Engineering (AI & ML) student based in Bhopal, MP, India. Exploring Full Stack Web Development and AI/ML.",
  keywords: [
    "Krishna Shrivastava",
    "Portfolio",
    "Bhopal",
    "B.Tech CSE",
    "AI/ML Student",
    "Full-Stack Developer",
    "Crop Recommendation System",
    "Student Management Dashboard",
    "React",
    "Next.js",
    "Tailwind CSS"
  ],
  authors: [{ name: "Krishna Shrivastava" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="bg-black text-white font-sans min-h-screen relative selection:bg-cyber-cyan/30 selection:text-cyber-cyan">
        {/* Cyber Grid Background Elements */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-30"></div>
          <div className="absolute inset-0 cyber-grid-dots opacity-40"></div>
          {/* Futuristic Gradient Orbs */}
          <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyber-cyan/10 blur-[150px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-cyber-purple/10 blur-[180px] pointer-events-none"></div>
        </div>
        
        {/* Main Content Wrapper */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
