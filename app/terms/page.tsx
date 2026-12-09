import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service and usage guidelines for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-10 py-12 text-white/80 space-y-6">
      <h1 className="font-display text-3xl md:text-4xl font-extrabold text-white">
        Terms of Service
      </h1>
      <p className="leading-relaxed">
        By accessing {SITE_NAME} ({SITE_URL}), you agree to use this website
        solely for lawful, personal, non-commercial discovery and browsing.
      </p>
      <p className="leading-relaxed">
        {SITE_NAME} indexes publicly available metadata and embeds third-party
        media players; no media files are hosted on our servers. If you believe
        any linked content infringes your copyright, please contact{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-neon-cyan hover:underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
      <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
        <Link href="/about" className="text-neon-cyan hover:underline">
          About
        </Link>
        <Link href="/contact" className="text-neon-cyan hover:underline">
          Contact
        </Link>
        <Link href="/privacy" className="text-neon-cyan hover:underline">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}

