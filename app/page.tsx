import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContentRow from "@/components/ContentRow";
import OTTRow from "@/components/OTTRow";
import HomeAppBanner from "@/components/HomeAppBanner";
import {
  getTrending,
  getPopular,
  getTopRated,
  getNowPlayingMovies,
  getOnTheAirTV,
  discoverAnime,
} from "@/lib/tmdb";
import { getOTTPlatforms } from "@/lib/ott";
import { dailyShuffle } from "@/lib/utils";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `${SITE_NAME} — Watch Movies, TV Shows & Anime Online Free`,
  description: SITE_DESCRIPTION,
  keywords: [
    "WaveFlix",
    "watch movies online free",
    "watch tv shows online free",
    "watch anime online free",
    "free streaming site",
    "trending movies",
    "trending tv shows",
    "trending anime",
    "OTT platforms",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Watch Movies, TV Shows & Anime Online Free`,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Watch Movies, TV Shows & Anime Online Free`,
    description: SITE_DESCRIPTION,
  },
};

export default async function HomePage() {
  let trendingAll: Awaited<ReturnType<typeof getTrending>> = [];
  let popularMovies: Awaited<ReturnType<typeof getPopular>> = [];
  let popularTV: Awaited<ReturnType<typeof getPopular>> = [];
  let topRatedMovies: Awaited<ReturnType<typeof getTopRated>> = [];
  let nowPlaying: Awaited<ReturnType<typeof getNowPlayingMovies>> = [];
  let onAir: Awaited<ReturnType<typeof getOnTheAirTV>> = [];
  let animeTV: Awaited<ReturnType<typeof discoverAnime>> = { results: [], totalPages: 1 };
  let animeMovies: Awaited<ReturnType<typeof discoverAnime>> = { results: [], totalPages: 1 };
  let ottPlatforms: Awaited<ReturnType<typeof getOTTPlatforms>> = [];

  try {
    [
      trendingAll,
      popularMovies,
      popularTV,
      topRatedMovies,
      nowPlaying,
      onAir,
      animeTV,
      animeMovies,
      ottPlatforms,
    ] = await Promise.all([
      getTrending("all", "day").catch(() => []),
      getPopular("movie").catch(() => []),
      getPopular("tv").catch(() => []),
      getTopRated("movie").catch(() => []),
      getNowPlayingMovies().catch(() => []),
      getOnTheAirTV().catch(() => []),
      discoverAnime("tv").catch(() => ({ results: [], totalPages: 1 })),
      discoverAnime("movie").catch(() => ({ results: [], totalPages: 1 })),
      getOTTPlatforms().catch(() => []),
    ]);
  } catch (err) {
    console.error("HomePage data fetch failed:", err);
  }

  const heroPool = dailyShuffle(trendingAll, "hero").slice(0, 5);
  const trendingRow = dailyShuffle(trendingAll, "trending").slice(0, 12);
  const moviesRow = dailyShuffle(popularMovies, "movies").slice(0, 12);
  const tvRow = dailyShuffle(popularTV, "tv").slice(0, 12);
  const animeRow = dailyShuffle([...animeTV.results, ...animeMovies.results], "anime").slice(0, 12);
  const topRatedRow = dailyShuffle(topRatedMovies, "top-rated").slice(0, 12);
  const nowPlayingRow = dailyShuffle(nowPlaying, "now-playing").slice(0, 12);
  const onAirRow = dailyShuffle(onAir, "on-air").slice(0, 12);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: `${SITE_NAME} — Watch Movies, TV Shows & Anime Online Free`,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "ItemList",
        name: "Trending Today on WaveFlix",
        itemListElement: trendingRow.slice(0, 10).map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/details/${item.mediaType}/${item.id}`,
          name: item.title,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `What is ${SITE_NAME}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${SITE_NAME} is an online entertainment guide where you can discover and watch trending movies, TV shows, anime, and OTT platform catalogs.`,
            },
          },
          {
            "@type": "Question",
            name: `How do I search for titles on ${SITE_NAME}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Use the search bar at ${SITE_URL}/search or browse curated categories across Movies, TV Shows, Anime, and OTT platforms.`,
            },
          },
          {
            "@type": "Question",
            name: `How can I contact ${SITE_NAME}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Visit ${SITE_URL}/contact or email support@waveflix.online for support or DMCA inquiries.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Hero items={heroPool} />

      <OTTRow platforms={ottPlatforms} />

      <div className="mt-2 md:mt-4">
        <ContentRow
          title="Trending Today"
          subtitle="Updated daily, straight from TMDB"
          items={trendingRow}
          viewAllHref="/movies?sort=trending"
          accent="#ff3ea5"
        />

        <ContentRow
          title="New Releases"
          subtitle="Fresh in theaters right now"
          items={nowPlayingRow}
          viewAllHref="/movies?sort=now_playing"
          accent="#ffd23d"
        />
        <ContentRow
          title="Popular Movies"
          items={moviesRow}
          viewAllHref="/movies"
          accent="#4f7dff"
        />

        <ContentRow
          title="Popular TV Shows"
          items={tvRow}
          viewAllHref="/tv-shows"
          accent="#22e2d6"
        />

        {/* VerseStream Official App Banner */}
        <HomeAppBanner />

        <ContentRow
          title="Anime Spotlight"
          subtitle="Top anime series & films"
          items={animeRow}
          viewAllHref="/anime"
          accent="#8b5cf6"
        />

        <ContentRow
          title="Airing This Week"
          items={onAirRow}
          viewAllHref="/tv-shows?sort=on_the_air"
          accent="#3ddc84"
        />
        <ContentRow
          title="Top Rated"
          subtitle="Critically acclaimed favorites"
          items={topRatedRow}
          viewAllHref="/movies?sort=top_rated"
          accent="#ff8a3d"
        />
      </div>
    </div>
  );
}
