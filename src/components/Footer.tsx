import Link from "next/link";
import {
  siteConfig,
  footerResourceLinks,
  footerExamLinks,
  footerSiteLinks,
  contactEmailLink,
} from "@/lib/site-config";

// No mailing-list sign-up in the footer (PR 1): the site collects no email
// addresses, and contact is by email link only (owner decision AD-12).
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="font-display text-2xl">
              Ajay Sahu <span className="text-gold">Physics</span>
            </div>
            <p className="mt-3 text-sm text-white/60 leading-relaxed max-w-sm">
              Physics that makes you score. Physics learning resources for Class 11,
              Class 12, JEE and NEET, with chapter-wise study resources
              being rebuilt from openly licensed and independently written
              material.
            </p>
            <div className="mt-5 gold-rule" />
            <a
              href={contactEmailLink("Question for Ajay Sir")}
              className="mt-5 inline-flex items-center min-h-6 gap-2 text-sm font-semibold text-gold hover:text-gold-light transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              Email Ajay Sir
            </a>
            <div className="mt-5 flex items-center gap-4 text-sm">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center min-h-6 text-white/70 hover:text-gold transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center min-h-6 text-white/70 hover:text-gold transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerResourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              Exams &amp; Classes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerExamLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerSiteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={contactEmailLink("Question for Ajay Sir")}
                  className="text-white/70 hover:text-white transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
          <p>&copy; {year} Ajay Sahu Physics. All rights reserved.</p>
          <p>Built for students who want physics that makes them score.</p>
        </div>
      </div>
    </footer>
  );
}
