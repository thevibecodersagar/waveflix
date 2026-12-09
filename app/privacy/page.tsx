import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and cookie disclosures for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-10 py-12 text-white/80 space-y-6">
      <h1 className="font-display text-3xl md:text-4xl font-extrabold text-white">
        Privacy Policy
      </h1>
      <p className="leading-relaxed">
        {SITE_NAME} respects your privacy. We use privacy-friendly analytics and
        third-party advertising partners to keep the service free. Standard
        browser storage may be used to remember playback preferences and ad
        cooldowns.
      </p>
      <p className="leading-relaxed">
        For privacy questions or data removal requests, contact{" "}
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
        <Link href="/terms" className="text-neon-cyan hover:underline">
          Terms of Service
        </Link>
      </div>
    </div>
  );
}

