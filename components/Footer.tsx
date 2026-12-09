import Link from "next/link";
import { SITE_NAME, SITE_EMAIL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/30 mt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-semibold text-white/80">{SITE_NAME}</span>
          <a href={`mailto:${SITE_EMAIL}`} className="hover:text-white transition-colors">
            {SITE_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <a href="/llms.txt" className="hover:text-white transition-colors">
            llms.txt
          </a>
        </nav>
      </div>
    </footer>
  );
}

