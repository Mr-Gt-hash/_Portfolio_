"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioConfig } from "@/config/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "work", href: "/projects" },
    { name: "about", href: "/about" },
    { name: "resume", href: "/resume" },
  ];

  // Get active link label (similar to page-label in irinamoi.com)
  const getPageLabel = () => {
    if (pathname === "/") return "hello";
    if (pathname === "/projects") return "work";
    if (pathname === "/about") return "about";
    if (pathname === "/resume") return "cv";
    return "index";
  };

  const splitLetters = (word: string) => {
    return word.split("").map((letter, idx) => (
      <span key={idx} style={{ animationDelay: `${idx * 30}ms` }}>
        {letter}
      </span>
    ));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-light)] bg-[var(--background)] transition-colors duration-800">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-12">
        {/* Left Page Title / Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="font-mono text-sm font-bold tracking-tight uppercase border-r border-[var(--border-light)] pr-6">
            GT<span className="text-primary">.</span>dev
          </Link>
          <span className="font-romie text-lg text-slate-500 capitalize leading-none hidden sm:inline-block">
            {getPageLabel()}
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="flex items-center gap-8 sm:gap-12">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 letter-jump-link ${
                  isActive
                    ? "text-primary"
                    : "text-[var(--foreground)] opacity-70 hover:opacity-100"
                }`}
              >
                {splitLetters(link.name)}
              </Link>
            );
          })}
        </nav>

        {/* Socials & Print/Resume */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href={portfolioConfig.personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-70 hover:opacity-100 transition-opacity"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-70 hover:opacity-100 transition-opacity"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
