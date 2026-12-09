import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AmbientBackground from "@/components/AmbientBackground";
import KeyboardShortcuts from "@/components/KeyboardShortcuts";
import TelegramButton from "@/components/TelegramButton";
import AdsterraPopunder from "@/components/AdsterraPopunder";
import WebMCPTools from "@/components/WebMCPTools";
import Footer from "@/components/Footer";
import AppDownloadModal from "@/components/AppDownloadModal";
import FloatingAppButton from "@/components/FloatingAppButton";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_EMAIL, SITE_PHONE, SITE_ADDRESS, SITE_SAME_AS } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Movies, TV Shows & Anime`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    // Brand & General
    "WaveFlix",
    "WaveFlix streaming",
    "waveflix.online",
    "watch movies online free",
    "free movie streaming sites",

    // Movies Search Queries
    "watch full movies online free",
    "free hd movies stream",
    "watch latest movies online free",
    "best free movie websites",
    "watch movies online without signing up",
    "free movies online full length",
    "stream hollywood movies free",
    "stream bollywood movies online free",
    "watch marvel movies online free",
    "watch harry potter online free",

    // TV Shows & Web Series Search Queries
    "watch tv shows online free",
    "watch series online free",
    "free tv show streaming",
    "watch web series free online",
    "watch stranger things online free",
    "watch game of thrones online free",
    "watch house of the dragon free online",

    // Anime Search Queries
    "watch anime online free",
    "free anime streaming sites",
    "stream anime english subbed",
    "watch anime english dubbed free",
    "watch one piece online free",
    "watch demon slayer online free",
    "watch naruto online free",
    "watch jujutsu kaisen free online",
    "watch attack on titan online free",

    // OTT & Platforms Queries
    "free OTT platform streaming",
    "watch Netflix shows free online",
    "watch Prime Video shows free",
    "watch Disney Plus series free",
    "watch HBO Max online free",
    "soap2day alternatives",
    "fmovies alternatives",
    "123movies alternatives",
    "free streaming app for movies and tv shows",
    "watch anime free",
    "watch free movies and tv shows"
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Movies, TV Shows & Anime`,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Movies, TV Shows & Anime`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "google-adsense-account": "ca-pub-3119498931056624",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b12",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Unbounded:wght@500;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://image.tmdb.org" />
        <link rel="dns-prefetch" href="https://image.tmdb.org" />
      </head>
      <body
        className="bg-base-900 text-white antialiased"
        style={{ fontFamily: "'Sora', sans-serif" }}
        suppressHydrationWarning
      >
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3119498931056624"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* Adsterra Popunder — next/script se load karo */}
        <Script
          src="https://interventioncopiedloitering.com/ea/0b/66/ea0b6624392f4516e561df54bbceefaf.js"
          strategy="afterInteractive"
        />
        {/* Adsterra SocialBar */}
        {/* Google tag (gtag.js) — Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TQLZB238N7"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TQLZB238N7');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xhmdg5vzag");
          `}
        </Script>

        {/* Cloudflare Web Analytics */}
        <Script
          id="cf-web-analytics"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "e30508b020f44aafb314f63d2d9e296d"}'
        />

        {/* Organization + WebSite structured data — helps Google understand
            the brand and can enable the sitelinks search box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  description: SITE_DESCRIPTION,
                  email: SITE_EMAIL,
                  telephone: SITE_PHONE,
                  address: {
                    "@type": "PostalAddress",
                    ...SITE_ADDRESS,
                  },
                  logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/icon.svg`,
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer support",
                    email: SITE_EMAIL,
                    telephone: SITE_PHONE,
                    url: `${SITE_URL}/contact`,
                  },
                  sameAs: SITE_SAME_AS,
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: `${SITE_URL}/search?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />

        <AmbientBackground />
        <KeyboardShortcuts />
        <AdsterraPopunder />
        <WebMCPTools />
        <Navbar />
        <main className="relative z-10 min-h-screen pb-24 md:pb-0 pt-[64px] md:pt-[76px]">
          {children}
        </main>
        <Footer />
        <TelegramButton />
        <FloatingAppButton />
        <AppDownloadModal />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var mc=navigator.modelContext;if(!mc||typeof mc.registerTool!=='function')return;if(window.__wfWebMCPRegistered)return;window.__wfWebMCPRegistered=true;mc.registerTool({name:'search_waveflix',description:'Search movies, TV shows, and anime on WaveFlix by title.',inputSchema:{type:'object',properties:{query:{type:'string',description:'Title or keyword to search for'}},required:['query']},execute:function(i){var q=String((i&&i.query)||'').trim();if(!q)return Promise.resolve({results:[]});return fetch('/api/search?q='+encodeURIComponent(q)).then(function(r){return r.json();});}});mc.registerTool({name:'discover_waveflix',description:'Discover trending or popular movies, TV shows, and anime.',inputSchema:{type:'object',properties:{type:{type:'string',enum:['movie','tv']},page:{type:'number'}}},execute:function(i){var t=(i&&i.type)==='tv'?'tv':'movie';var p=Number(i&&i.page)||1;return fetch('/api/discover?type='+t+'&page='+p).then(function(r){return r.json();});}});}catch(e){}})();`,
          }}
        />
      </body>
    </html>
  );
}
