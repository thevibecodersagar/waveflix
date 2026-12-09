import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_EMAIL } from "@/lib/site";

export async function GET() {
  const content = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Key Pages
- [Home](${SITE_URL}/): Trending movies, TV shows, anime, and OTT platforms.
- [Movies](${SITE_URL}/movies): Browse popular, trending, and top-rated movies.
- [TV Shows](${SITE_URL}/tv-shows): Browse popular and currently airing TV series.
- [Anime](${SITE_URL}/anime): Discover top anime series and animated films.
- [OTT Platforms](${SITE_URL}/ott): Browse catalogs by streaming platform.
- [Search](${SITE_URL}/search): Search across movies, TV shows, and anime.

## Company & Legal
- [About](${SITE_URL}/about): About ${SITE_NAME} and how the platform works.
- [Contact](${SITE_URL}/contact): Contact ${SITE_NAME} (${SITE_EMAIL}).
- [Terms of Service](${SITE_URL}/terms): Terms of use and DMCA information.
- [Privacy Policy](${SITE_URL}/privacy): Privacy and cookie disclosures.

## Agent & Machine Interfaces
- [Markdown Homepage](${SITE_URL}/?format=markdown): Token-efficient Markdown representation (or send \`Accept: text/markdown\`).
- [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json): SEP-1649 MCP server metadata.
- [Sitemap](${SITE_URL}/sitemap.xml): XML sitemap index.
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

