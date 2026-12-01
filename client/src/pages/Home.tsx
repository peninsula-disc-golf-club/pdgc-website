// ============================================================
// Home Page — Peninsula Disc Golf Club
// Design: Outdoor Adventure Editorial
// Sections: Hero, Stats
// ============================================================

import { ArrowRight, Users, TreePine } from "lucide-react";
import { sitePath } from "@/lib/utils";

const HERO_IMAGE = sitePath("images/harrison_hole2.jpg");

const stats: { icon: typeof Users; value: string; label: string; href?: string }[] = [
  { icon: Users, value: "1,000+", label: "Active Members" },
  { icon: TreePine, value: "2", label: "Courses", href: sitePath("about/#courses") },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-[oklch(0_0_0/0.50)] backdrop-blur-xs md:hidden" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-evergreen-deep/92 via-evergreen-deep/45 to-transparent" />

        <div className="relative z-10 container pb-20 pt-32">
          <div className="max-w-3xl md:bg-black/40 md:backdrop-blur-sm rounded-lg p-8">

            <h1 className="font-display text-5xl md:text-7xl font-semibold leading-tight mb-6 animate-fade-up">
              <span className="block text-white">Peninsula</span>
              <span className="block mt-2 font-body text-xl md:text-2xl font-bold uppercase tracking-[0.18em] text-cream">
                Disc Golf Club
              </span>
            </h1>
            <p className="font-body text-lg md:text-xl text-white/80 max-w-xl mb-8 animate-fade-up animate-fade-up-delay-1">
              A community-driven non-profit bringing players of all skill levels together through tournaments, leagues, clinics, and course stewardship.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up animate-fade-up-delay-2">
              <a
                href={sitePath("events/")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white font-body font-bold rounded transition-colors text-sm"
              >
                View Events <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={sitePath("about/")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 hover:bg-white/25 text-white font-body font-bold rounded transition-colors text-sm backdrop-blur-sm border border-white/20"
              >
                Our Mission
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-white/40">
          <div className="w-px h-12 bg-white/20" />
          <span className="font-mono-brand text-[10px] tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-evergreen py-10">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
            {stats.map(({ icon: Icon, value, label, href }) => {
              const content = (
                <>
                  <Icon className="w-6 h-6 text-sage" />
                  <span className="font-display text-3xl font-semibold text-white">{value}</span>
                  <span className="font-mono-brand text-[10px] tracking-widest uppercase text-white/50 group-hover:text-white/80 transition-colors">
                    {label}
                  </span>
                </>
              );
              const className = "flex flex-col items-center text-center gap-2";
              return href ? (
                <a
                  key={label}
                  href={href}
                  className={`${className} group justify-self-center rounded-lg px-6 py-2 hover:bg-white/5 transition-colors`}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className={className}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
