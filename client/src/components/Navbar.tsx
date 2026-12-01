// ============================================================
// Navbar — Peninsula Disc Golf Club
// Design: Outdoor Adventure Editorial
// Fixed navigation with a mobile disclosure
// ============================================================

import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { sitePath } from "@/lib/utils";

const LOGO_IMAGE = sitePath("logos/PDGC_PrimaryHorz_OneColor_White_72ppi.png");

const navLinks = [
  { href: sitePath(), label: "Home" },
  { href: sitePath("events/"), label: "Events" },
  { href: sitePath("about/"), label: "About" },
];

interface NavbarProps {
  currentPath?: string;
  logo?: ReactNode;
}

export default function Navbar({ currentPath, logo }: NavbarProps) {
  const activePath = currentPath?.replace(/\/?$/, "/");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-evergreen shadow-lg"
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href={sitePath()} className="flex items-center gap-2 group">
          {logo ?? (
            <img src={LOGO_IMAGE} alt="Peninsula Disc Golf Club" className="h-10 md:h-12 w-auto group-hover:scale-105 transition-transform" />
          )}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activePath === link.href ? "page" : undefined}
              className={`px-4 py-2 font-body text-sm font-700 tracking-wide transition-colors rounded-sm relative group ${
                activePath === link.href
                  ? "text-cream"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              {activePath === link.href && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-red rounded-full" />
              )}
            </a>
          ))}
          <a
            href={sitePath("events/")}
            className="ml-4 px-5 py-2 bg-brand-red hover:bg-brand-red-dark text-white font-body text-sm font-bold rounded transition-colors"
          >
            Join a Round
          </a>
        </nav>

        <details className="group md:hidden">
          <summary className="block cursor-pointer p-2 text-white [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Toggle menu</span>
            <Menu className="w-6 h-6 group-open:hidden" />
            <X className="hidden w-6 h-6 group-open:block" />
          </summary>
          <nav className="absolute inset-x-0 top-full bg-evergreen border-t border-white/10 pb-4">
            <div className="container flex flex-col gap-1 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activePath === link.href ? "page" : undefined}
                  className={`px-3 py-3 font-body text-base transition-colors border-b border-white/5 ${
                    activePath === link.href
                      ? "text-cream font-bold"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={sitePath("events/")}
                className="mt-3 px-5 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-body text-sm font-bold rounded text-center transition-colors"
              >
                Join a Round
              </a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
