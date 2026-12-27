"use client";

import { portfolioConfig } from "@/config/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Printer, Mail } from "lucide-react";

export default function Resume() {
  const { personal, skills, certifications, timeline, projects } = portfolioConfig;
  const workExperience = timeline.filter((item) => item.type === "work");
  const education = timeline.filter((item) => item.type === "education");
  const featuredProjects = projects.filter((p) => p.featured);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-12 print:p-0 print:bg-white print:text-black transition-colors duration-800">
      {/* Action Header - Hidden when printing */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[var(--border-light)] print:hidden">
        <div className="text-left">
          <h1 className="text-xl font-bold font-display text-[var(--foreground)]">Curriculum Vitae</h1>
          <p className="text-xs text-slate-500 mt-1">Print or save the official developer resume.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full bg-[#121314] text-white px-5 py-2.5 text-xs font-semibold hover:bg-slate-800 transition duration-300 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print Resume
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <div className="bg-slate-900/5 border border-[var(--border-light)] rounded-3xl p-8 sm:p-12 shadow-sm print:bg-white print:border-none print:shadow-none print:p-0">
        {/* Profile Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-[var(--border-light)] pb-8 mb-8 print:pb-6 print:mb-6">
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] font-display print:text-black">
              {personal.name}
            </h2>
            <p className="text-xs font-bold text-primary tracking-widest uppercase mt-1">
              {personal.title}
            </p>
          </div>
          <div className="flex flex-col gap-1.5 text-xs text-slate-500 text-left md:text-right print:text-slate-700">
            <p className="flex items-center md:justify-end gap-1.5 font-mono text-[10px]">
              <Mail className="h-3.5 w-3.5" />
              <a href={`mailto:${personal.socials.email}`} className="hover:underline">
                {personal.socials.email}
              </a>
            </p>
            <p className="flex items-center md:justify-end gap-1.5 font-mono text-[10px]">
              <GithubIcon className="h-3.5 w-3.5" />
              <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                github.com/Mr-Gt-hash
              </a>
            </p>
            <p className="flex items-center md:justify-end gap-1.5 font-mono text-[10px]">
              <LinkedinIcon className="h-3.5 w-3.5" />
              <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                linkedin.com/in/heyiamgt
              </a>
            </p>
            <p className="font-mono text-[10px] text-slate-500">{personal.location}</p>
          </div>
        </header>

        {/* Two-Column Print Layout / Normal Responsive Flow */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
          {/* Main timeline Column */}
          <div className="md:col-span-8 flex flex-col gap-8 print:gap-6 text-left">
            {/* Summary */}
            <section>
              <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase mb-3 border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
                Summary
              </h3>
              <p className="text-xs leading-relaxed text-slate-650 text-justify font-sans print:text-slate-800">
                {personal.bio} {personal.valueProposition}
              </p>
            </section>

            {/* Experience */}
            <section className="flex flex-col gap-6">
              <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase mb-2 border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
                Experience
              </h3>
              {workExperience.map((job) => (
                <div key={job.id} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-baseline gap-2">
                    <h4 className="text-sm font-bold text-[var(--foreground)] font-display print:text-black">{job.title}</h4>
                    <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">{job.year}</span>
                  </div>
                  <div className="text-xs font-semibold text-primary">{job.companyOrInstitution}</div>
                  <ul className="list-disc list-outside pl-4 text-[11px] text-slate-650 space-y-1.5 font-sans print:text-slate-800">
                    {job.description.map((desc, idx) => (
                      <li key={idx}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>

          {/* Sidebar Skills Column */}
          <div className="md:col-span-4 flex flex-col gap-8 print:gap-6 text-left">
            {/* Skills */}
            <section className="flex flex-col gap-4">
              <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
                Skills
              </h3>
              {skills.slice(0, 4).map((cat) => (
                <div key={cat.title} className="flex flex-col gap-2">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-display">{cat.title}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-slate-900/5 border border-[var(--border-light)] px-2 py-0.5 text-[9px] font-semibold text-slate-500 print:bg-slate-100 print:text-slate-800 print:border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* Education */}
            <section className="flex flex-col gap-4">
              <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col gap-1">
                  <h4 className="text-xs font-bold text-[var(--foreground)] font-display print:text-black">{edu.title}</h4>
                  <p className="text-[11px] font-semibold text-primary">{edu.companyOrInstitution}</p>
                  <span className="text-[10px] font-mono text-slate-500">{edu.year}</span>
                </div>
              ))}
            </section>

            {/* Certifications */}
            <section className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
                Certifications
              </h3>
              <ul className="space-y-1.5 text-[11px] text-slate-600 print:text-slate-800">
                {certifications.map((cert) => (
                  <li key={cert}>• {cert}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Page 2 Print Separator / Bottom projects highlight */}
        <div className="border-t border-[var(--border-light)] pt-8 mt-8 print:pt-6 print:mt-6 text-left">
          <section>
            <h3 className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase mb-4 border-b border-[var(--border-light)] pb-1.5 font-display print:text-black">
              Featured Projects Highlight
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuredProjects.slice(0, 4).map((proj) => (
                <div key={proj.name} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[var(--foreground)] font-display print:text-black">{proj.name}</h4>
                    <span className="text-[9px] font-bold text-secondary uppercase font-mono">{proj.language}</span>
                  </div>
                  <p className="text-[10px] text-slate-600 leading-relaxed font-sans print:text-slate-850">
                    {proj.description}
                  </p>
                  <span className="text-[9px] font-mono text-slate-500">
                    GitHub: {proj.url.replace("https://github.com/", "")}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
