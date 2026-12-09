import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME}, our streaming catalog for movies, TV shows, anime, and OTT platforms.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-10 py-12 text-white/80 space-y-6">
      <h1 className="font-display text-3xl md:text-4xl font-extrabold text-white">
        About {SITE_NAME}
      </h1>
      <p className="leading-relaxed">
        {SITE_NAME} is a modern discovery and streaming guide built to help users
        explore trending movies, popular TV shows, anime, and OTT platform
        catalogs in one fast, mobile-friendly interface.
      </p>
      <p className="leading-relaxed">
        Metadata, posters, ratings, and episode schedules are powered by public
        entertainment databases so visitors can quickly find trailers, cast
        details, and available streams.
      </p>
      <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
        <Link href="/contact" className="text-neon-cyan hover:underline">
          Contact Us
        </Link>
        <Link href="/terms" className="text-neon-cyan hover:underline">
          Terms of Service
        </Link>
        <Link href="/privacy" className="text-neon-cyan hover:underline">
          Privacy Policy
        </Link>
        <a href={`mailto:${SITE_EMAIL}`} className="text-neon-cyan hover:underline">
          {SITE_EMAIL}
        </a>
      </div>
    </div>
  );
}

