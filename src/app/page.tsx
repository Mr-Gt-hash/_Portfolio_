"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function Home() {
  const [activeTheme, setActiveTheme] = useState<"beige" | "rose" | "dark">("beige");

  // Dynamically update document body attributes when activeTheme changes
  useEffect(() => {
    const body = document.body;
    body.className = "min-h-full flex flex-col transition-colors duration-800 ";
    if (activeTheme === "dark") {
      body.classList.add("theme-dark");
    } else if (activeTheme === "rose") {
      body.classList.add("theme-rose");
    } else {
      body.classList.add("theme-beige");
    }
  }, [activeTheme]);

  const featuredProjects = portfolioConfig.projects.filter((p) => p.featured);

  const services = [
    "Multi-Agent Orchestration",
    "Concept & RAG strategy",
    "Website & App design",
    "Workflow automation",
    "Motion & UI micro-interactions",
    "+ Moments of delight"
  ];

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#6366f1", "#06b6d4", "#9d868f"],
    });
  };

  const splitLetters = (word: string) => {
    return word.split("").map((letter, idx) => (
      <span key={idx} className="inline-block transition-transform duration-300" style={{ transitionDelay: `${idx * 15}ms` }}>
        {letter}
      </span>
    ));
  };

  return (
    <div className="w-full">
      {/* 1. INTRODUCTION SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          <p className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60 mb-6">
            WELCOME TO THE
          </p>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-8 font-display">
            Collection <br />
            <span className="font-romie font-normal text-slate-500">of my</span> <br />
            Recent Work
          </h1>

          <p className="font-romie text-xl sm:text-2xl text-slate-600 max-w-2xl leading-relaxed mb-8">
            {portfolioConfig.personal.bio}
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider border-b border-[var(--foreground)] pb-1.5 hover:text-primary hover:border-primary transition-colors duration-300"
            >
              Explore work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-60 hover:opacity-100 pb-1.5 transition-opacity duration-300"
            >
              Learn about me
            </Link>
          </div>
        </div>

        {/* Decorative Grid Mockup Component (Irina's small small assets look) */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative w-64 h-80 bg-slate-900/10 border border-[var(--border-light)] rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 h-24 w-24 bg-primary/10 rounded-full blur-xl" />
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] opacity-50">SYS.LOG</span>
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            </div>
            <div className="space-y-2 my-8 font-mono text-[11px] opacity-75">
              <p className="text-primary">&gt; init gt_omni</p>
              <p>&gt; 22 modes • 220 cmds... OK</p>
              <p>&gt; cyber_ai &amp; rag... READY</p>
              <p className="text-secondary">&gt; system active</p>
            </div>
            <div className="flex justify-between items-center text-xs border-t border-[var(--border-light)] pt-4">
              <span className="font-bold">GT.dev</span>
              <span className="font-romie text-slate-500">2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOCUS SECTION (Background rose/dark theme-swappable) */}
      <section className="w-full bg-slate-950/5 border-y border-[var(--border-light)] py-28 transition-all duration-800">
        <div className="mx-auto max-w-7xl px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60 mb-6">
              MY FOCUS
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] font-display mb-8">
              Bold <br />
              <span className="font-romie font-normal text-slate-500">&amp;</span> Thoughtful <br />
              systems rooted <br />
              <span className="font-romie font-normal text-slate-500">in</span> automation <br />
              <span className="font-romie font-normal text-slate-500">&amp;</span> security
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 max-w-md">
              I lead systems engineering work and build clean responsive interfaces, engineering robust serverless backends and smarter software.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center lg:pl-12">
            <p className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60 mb-6">
              WHAT I HELP WITH
            </p>
            <ul className="space-y-4 font-romie text-xl sm:text-2xl text-slate-800">
              {services.map((service, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="text-primary text-xs">•</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK (Grid divided clean layout) */}
      <section className="relative mx-auto max-w-7xl px-6 py-28 sm:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-20 border-b border-[var(--border-light)] pb-8">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60 mb-3">
              CASE STUDIES
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight font-display">
              Selected Projects
            </h2>
          </div>
          <span className="font-romie text-lg text-slate-500">
            01 / {String(featuredProjects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Vertical list of projects with clean dividers */}
        <div className="flex flex-col">
          {featuredProjects.map((proj, idx) => (
            <div
              key={proj.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-16 border-b border-[var(--border-light)] items-center group"
            >
              {/* Project Index and Info */}
              <div className="lg:col-span-5 text-left flex flex-col items-start">
                <span className="font-mono text-xs font-bold text-primary mb-3">0{idx + 1}</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display mb-4 group-hover:text-primary transition-colors duration-300">
                  {proj.name}
                </h3>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-4">
                  {proj.category}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mb-6 max-w-sm">
                  {proj.description}
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider letter-jump-link"
                  >
                    {splitLetters("view code")}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                    >
                      live demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Offset Visual Element (Simulation of overlapping case study images) */}
              <div className="lg:col-span-7 flex justify-end gap-4">
                <div className="w-56 h-40 bg-[#0a0f1d]/5 border border-[var(--border-light)] rounded-xl flex items-center justify-center p-4 relative overflow-hidden group-hover:border-primary/20 transition-colors duration-300 shadow-sm">
                  <div className="text-center font-mono text-[10px] text-slate-500">
                    <p className="font-bold text-[var(--foreground)] mb-2">{proj.name}</p>
                    <p>lang: {proj.language}</p>
                  </div>
                </div>
                <div className="w-56 h-40 bg-[#0a0f1d]/5 border border-[var(--border-light)] rounded-xl flex items-center justify-center p-4 relative overflow-hidden hidden sm:flex group-hover:border-secondary/20 transition-colors duration-300 shadow-sm mt-8">
                  <div className="text-center font-mono text-[10px] text-slate-500">
                    <p className="font-bold text-[var(--foreground)] mb-2">category</p>
                    <p>{proj.category}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. MOMENTS OF DELIGHT AREA (Theme Swapper & Confetti) */}
      <section className="w-full border-t border-[var(--border-light)] bg-slate-900/5 py-24 text-center transition-all duration-800">
        <div className="mx-auto max-w-4xl px-6 sm:px-12 flex flex-col items-center gap-8">
          <p className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-60">
            INTERACTION
          </p>
          
          <h2 className="text-3xl font-extrabold tracking-tight font-display">
            A Moment <span className="font-romie font-normal">of</span> Delight
          </h2>

          <p className="text-xs text-slate-600 max-w-md leading-relaxed">
            Customize your website experience by swapping theme color variables, or celebrate your visit with a trigger confetti blast.
          </p>

          {/* Theme selector tabs */}
          <div className="flex items-center gap-3 p-1.5 bg-[#030303]/5 border border-[var(--border-light)] rounded-full">
            {(["beige", "rose", "dark"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setActiveTheme(t)}
                className={`px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTheme === t
                    ? "bg-[#121314] text-white shadow-sm"
                    : "text-slate-500 hover:text-[#121314]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={triggerConfetti}
            className="mt-4 px-8 py-3.5 bg-[#121314] text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
          >
            Trigger Celebration 🎉
          </button>
        </div>
      </section>
    </div>
  );
}
