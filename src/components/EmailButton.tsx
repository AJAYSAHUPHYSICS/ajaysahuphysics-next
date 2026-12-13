import { contactEmailLink } from "@/lib/site-config";

type Props = {
  /** Prefilled subject line. Never put a student's personal details here. */
  subject: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

/**
 * Contact button (owner decision AD-12: email is the only contact path).
 * Opens the visitor's own email app addressed to the published contact
 * address, with a subject filled in. No form, no data processor, and no
 * analytics event: the site never sees what the visitor writes.
 */
export default function EmailButton({ subject, children, variant = "solid", className = "" }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-gold";
  const styles =
    variant === "solid"
      ? "bg-gold text-navy-deep hover:bg-gold-deep hover:text-white"
      : "border border-gold text-gold-deep hover:bg-gold hover:text-navy-deep";

  return (
    <a href={contactEmailLink(subject)} className={`${base} ${styles} ${className}`}>
      <svg
        width="18"
        height="18"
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
      {children}
    </a>
  );
}
