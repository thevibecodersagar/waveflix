import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} support or send DMCA and partnership inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-10 py-12 text-white/80 space-y-6">
      <h1 className="font-display text-3xl md:text-4xl font-extrabold text-white">
        Contact {SITE_NAME}
      </h1>
      <p className="leading-relaxed">
        For general support, feedback, broken stream reports, or DMCA/legal
        inquiries, please reach out directly via email:
      </p>
      <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
        <p className="text-sm text-white/60">Support &amp; Legal Email</p>
        <a
          href={`mailto:${SITE_EMAIL}`}
          className="text-lg font-bold text-neon-cyan hover:underline"
        >
          {SITE_EMAIL}
        </a>
      </div>
      <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
        <Link href="/about" className="text-neon-cyan hover:underline">
          About {SITE_NAME}
        </Link>
        <Link href="/terms" className="text-neon-cyan hover:underline">
          Terms of Service
        </Link>
        <Link href="/privacy" className="text-neon-cyan hover:underline">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}

