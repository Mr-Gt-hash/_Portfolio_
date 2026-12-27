"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { Search, ExternalLink, GitFork, Star, Terminal } from "lucide-react";

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "AI & Automation", "Full-Stack", "Infrastructure & Tools", "Security & Misc"];

  // Filter projects by search query and category tab
  const filteredProjects = portfolioConfig.projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.language.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const splitLetters = (word: string) => {
    return word.split("").map((letter, idx) => (
      <span key={idx} className="inline-block transition-transform duration-300" style={{ transitionDelay: `${idx * 15}ms` }}>
        {letter}
      </span>
    ));
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 transition-colors duration-800">
      {/* Page Header */}
      <div className="max-w-3xl mb-16">
        <h1 className="font-mono text-xs font-bold tracking-widest text-primary uppercase mb-3">Repository Log</h1>
        <h2 className="text-3xl font-extrabold tracking-tight font-display sm:text-4xl">All Projects</h2>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed">
          A list of my open-source projects, forks, and automated pipelines, parsed directly from my GitHub profile.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-6 items-stretch md:items-center justify-between mb-16 border-y border-[var(--border-light)] py-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  isActive ? "text-[var(--foreground)]" : "text-slate-500 hover:text-[var(--foreground)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-category"
                    className="absolute inset-0 rounded-full bg-slate-900/5 border border-[var(--border-light)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative max-w-md w-full md:w-80">
          <Search className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/5 border border-[var(--border-light)] rounded-full text-xs text-[var(--foreground)] placeholder-slate-400 focus:outline-none focus:border-primary/40 transition duration-300"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4, delay: idx * 0.02 }}
              key={project.name}
              className="border border-[var(--border-light)] rounded-2xl p-6 flex flex-col group relative overflow-hidden bg-slate-900/5 hover:bg-slate-900/10 transition-all duration-300"
            >
              {/* Language and Stats */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1 rounded bg-slate-900/5 px-2.5 py-0.5 text-[9px] font-bold text-slate-500 border border-[var(--border-light)]">
                  <Terminal className="h-3 w-3" />
                  {project.language}
                </span>

                <div className="flex items-center gap-3">
                  {project.stars !== undefined && project.stars > 0 && (
                    <span className="flex items-center gap-0.5 text-xs text-yellow-500/80">
                      <Star className="h-3 w-3 fill-current" />
                      {project.stars}
                    </span>
                  )}
                  {project.forks !== undefined && project.forks > 0 && (
                    <span className="flex items-center gap-0.5 text-xs text-slate-500">
                      <GitFork className="h-3 w-3" />
                      {project.forks}
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Fork Indicators */}
              <div className="mb-2">
                <h3 className="text-lg font-bold text-[var(--foreground)] group-hover:text-primary transition-colors duration-300">
                  {project.name}
                </h3>
                {project.isFork && project.forkedFrom && (
                  <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 font-mono">
                    <GitFork className="h-3 w-3" />
                    forked from {project.forkedFrom}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="text-xs leading-relaxed text-slate-600 mb-6 flex-1">
                {project.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-[var(--border-light)]">
                <span className="text-[9px] font-bold text-secondary tracking-widest uppercase">{project.category}</span>
                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                    >
                      live
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider letter-jump-link"
                  >
                    {splitLetters("code")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-500 text-sm">No repositories match your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}
