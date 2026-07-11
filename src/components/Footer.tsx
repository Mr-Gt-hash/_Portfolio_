import { portfolioConfig } from "@/config/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[var(--border-light)] bg-[var(--background)] py-16 transition-colors duration-800">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        {/* Top half: big typography call to action */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-light)]">
          <div className="md:col-span-6 flex flex-col items-start">
            <p className="font-mono text-xs font-bold tracking-widest text-slate-500 uppercase mb-4">
              COLLABORATIONS &amp; CONTRACTS
            </p>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display mb-4">
              Let&apos;s build something <span className="font-romie font-normal">bold</span> together.
            </h3>
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              Open for full-time positions, advisory engagements, and workflow automation audits.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end justify-between">
            <div className="flex flex-col md:items-end gap-2 text-sm">
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SAY HELLO</span>
              <a
                href={`mailto:${portfolioConfig.personal.socials.email}`}
                className="text-lg font-bold hover:text-primary transition-colors underline decoration-1 decoration-[var(--border-light)] hover:decoration-primary"
              >
                {portfolioConfig.personal.socials.email}
              </a>
            </div>
            
            <div className="flex items-center gap-6 mt-8 md:mt-0">
              <a
                href={portfolioConfig.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 hover:opacity-100 transition-opacity"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={portfolioConfig.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 hover:opacity-100 transition-opacity"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom half: legal copy and index link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-mono font-bold text-[var(--foreground)] opacity-70 hover:opacity-100">
              GT.dev
            </Link>
            <span>&copy; {currentYear} Gaurav Thakur. All rights reserved.</span>
          </div>
          <div>
            <span className="font-romie">Crafted with Next.js &amp; Strategy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
