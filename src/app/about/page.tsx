"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";

export default function About() {
  const skillsCategories = portfolioConfig.skills;
  const timelineItems = portfolioConfig.timeline;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 transition-colors duration-800">
      {/* 1. BRAND STORY SECTION */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24"
      >
        <div className="lg:col-span-7 text-left">
          <motion.p variants={itemVariants} className="font-mono text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Core Profile
          </motion.p>
          <motion.h1 variants={itemVariants} className="text-3xl font-extrabold tracking-tight font-display text-[var(--foreground)] sm:text-4xl">
            About Gaurav Thakur
          </motion.h1>
          <motion.p variants={itemVariants} className="text-slate-600 text-sm leading-relaxed mt-4">
            {portfolioConfig.personal.bio}
          </motion.p>
          <motion.p variants={itemVariants} className="text-slate-600 text-sm leading-relaxed mt-4">
            {portfolioConfig.personal.valueProposition}
          </motion.p>
        </div>

        <div className="lg:col-span-5 border border-[var(--border-light)] rounded-2xl p-8 bg-slate-900/5 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 h-32 w-32 bg-primary/10 rounded-full blur-2xl" />
          <h3 className="font-mono text-xs font-bold text-secondary uppercase tracking-widest mb-4">Core Mission</h3>
          <p className="text-sm italic leading-relaxed text-slate-700 font-romie">
            &quot;{portfolioConfig.personal.mission}&quot;
          </p>
        </div>
      </motion.section>

      {/* 2. DETAILED SKILLS GRID */}
      <section className="mb-24">
        <div className="max-w-3xl mb-12 text-left">
          <h2 className="font-mono text-xs font-bold tracking-widest text-secondary uppercase mb-3">Capabilities</h2>
          <p className="text-2xl font-bold tracking-tight font-display text-[var(--foreground)] sm:text-3xl">Technical Competencies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.05 }}
              className="border border-[var(--border-light)] rounded-2xl p-6 bg-slate-900/5 text-left"
            >
              <h3 className="text-xs font-bold text-[var(--foreground)] mb-4 tracking-wider border-b border-[var(--border-light)] pb-2 uppercase font-display">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded bg-slate-900/5 border border-[var(--border-light)] px-3 py-1 text-[10px] font-semibold text-slate-500 transition duration-300 hover:border-primary/20 hover:text-[var(--foreground)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. TIMELINE FLOW */}
      <section className="relative">
        <div className="max-w-3xl mb-16 text-left">
          <h2 className="font-mono text-xs font-bold tracking-widest text-primary uppercase mb-3">Milestones</h2>
          <p className="text-2xl font-bold tracking-tight font-display text-[var(--foreground)] sm:text-3xl">Work Experience &amp; Education</p>
        </div>

        <div className="relative border-l border-[var(--border-light)] ml-4 md:ml-6 flex flex-col gap-12">
          {timelineItems.map((item, idx) => {
            const IsWork = item.type === "work";
            const Icon = IsWork ? Briefcase : GraduationCap;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-10 text-left"
              >
                {/* Timeline node icon */}
                <div className={`absolute left-0 top-0.5 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--background)] text-slate-500`}>
                  <Icon className="h-4 w-4" />
                </div>

                {/* Milestone content */}
                <div className="border border-[var(--border-light)] bg-slate-900/5 rounded-2xl p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-[var(--foreground)] font-display">{item.title}</h3>
                      <p className="text-xs text-primary font-semibold">{item.companyOrInstitution}</p>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1 font-mono text-[10px]">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.year}
                      </span>
                      {item.location && (
                        <span className="flex items-center gap-1 font-mono text-[10px]">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="list-disc list-outside pl-4 text-xs text-slate-650 space-y-2 leading-relaxed font-sans">
                    {item.description.map((desc, dIdx) => (
                      <li key={dIdx}>{desc}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. CERTIFICATIONS */}
      <section className="mt-24 pt-16 border-t border-[var(--border-light)] text-left">
        <h2 className="font-mono text-xs font-bold tracking-widest text-secondary uppercase mb-3">Credentials</h2>
        <p className="text-2xl font-bold tracking-tight font-display text-[var(--foreground)] sm:text-3xl mb-8">Certifications</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {portfolioConfig.certifications.map((cert) => (
            <div
              key={cert}
              className="border border-[var(--border-light)] rounded-xl px-5 py-4 bg-slate-900/5 text-xs font-semibold text-[var(--foreground)]"
            >
              {cert}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
