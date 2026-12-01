// ============================================================
// Footer — Peninsula Disc Golf Club
// Design: Outdoor Adventure Editorial — Deep evergreen bg
// ============================================================

import { Mail, Facebook, Instagram, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { sitePath } from "@/lib/utils";

const LOGO_IMAGE = sitePath(
  "logos/PDGC_Primary_Stacked_OneColor_White_72ppi.png",
);

export default function Footer({ logo }: { logo?: ReactNode }) {
  return (
    <footer className="bg-evergreen-deep text-white/80">
      {/* Main footer content */}
      <div className="container py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand column */}
        <div>
          <div className="mb-4">
            {logo ?? (
              <img
                src={LOGO_IMAGE}
                alt="Peninsula Disc Golf Club"
                className="h-32 w-auto"
              />
            )}
          </div>
          <p className="font-body text-sm leading-relaxed text-white/60 max-w-xs">
            A non-profit organization dedicated to growing disc golf on the
            Peninsula through community events, course stewardship, and youth
            outreach.
          </p>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-display font-semibold text-white text-base mb-4">
            Support Us
          </h4>
          <a
            href="https://www.zeffy.com/en-US/donation-form/disc-golf-2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-cream px-5 py-2.5 font-body text-sm font-bold text-brand-red transition-colors hover:bg-cream-soft hover:text-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            Donate via Zeffy
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-white text-base mb-4">
            Contact Us
          </h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 font-body text-sm text-white/60">
              <Mail className="w-4 h-4 text-sage flex-shrink-0" />
              <a
                href="mailto:info@peninsuladgc.org"
                className="hover:text-cream transition-colors"
              >
                info@peninsuladgc.org
              </a>
            </li>
          </ul>
          <h4 className="mt-5 font-display font-semibold text-white text-base mb-4">
            Follow Us
          </h4>
          <div className="flex flex-col gap-3">
            <div>
              <a
                href="https://www.facebook.com/groups/peninsuladgc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-brand-red hover:bg-brand-red-dark text-white font-body text-sm transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Join Our Facebook Group
              </a>
            </div>
            <div>
              <a
                href="https://www.instagram.com/peninsuladgc/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-brand-red hover:bg-brand-red-dark text-white font-body text-sm transition-colors"
              >
                <Instagram className="w-4 h-4" />
                Follow Us on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col lg:flex-row items-center lg:justify-between gap-x-6 gap-y-2 text-center lg:text-left font-body text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Peninsula Disc Golf Club. A 501(c)(3)
            Non-Profit Organization.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-x-3 gap-y-1">
            <span>EIN 41-5237729</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              ·
            </span>
            <address className="not-italic">
              730 Cowper Street, Palo Alto, CA 94301
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
