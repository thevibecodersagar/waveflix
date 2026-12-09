import { NextRequest, NextResponse } from "next/server";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_EMAIL } from "@/lib/site";

const LINK_HEADER = [
  `<${SITE_URL}/llms.txt>; rel="llms-txt"`,
  `<${SITE_URL}/?format=markdown>; rel="alternate"; type="text/markdown"`,
  `<${SITE_URL}/.well-known/mcp/server-card.json>; rel="mcp-server-card"`,
].join(", ");

function buildMarkdown(pathname: string): string {
  const base = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

- **Website:** ${SITE_URL}
- **Contact:** mailto:${SITE_EMAIL}
- **Catalog:** [Movies](${SITE_URL}/movies) | [TV Shows](${SITE_URL}/tv-shows) | [Anime](${SITE_URL}/anime) | [OTT Platforms](${SITE_URL}/ott) | [Search](${SITE_URL}/search)
- **Company & Legal:** [About](${SITE_URL}/about) | [Contact](${SITE_URL}/contact) | [Terms](${SITE_URL}/terms) | [Privacy](${SITE_URL}/privacy)
- **Agent Resources:** [llms.txt](${SITE_URL}/llms.txt) | [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json)
`;

  if (pathname === "/about") {
    return `${base}\n## About ${SITE_NAME}\n${SITE_NAME} is an online discovery and streaming guide for movies, TV shows, anime, and OTT platforms.\n`;
  }
  if (pathname === "/contact") {
    return `${base}\n## Contact\nFor support, feedback, or DMCA inquiries, email [${SITE_EMAIL}](mailto:${SITE_EMAIL}).\n`;
  }
  if (pathname === "/terms") {
    return `${base}\n## Terms of Service\nBy accessing ${SITE_NAME}, you agree to use the service for personal, non-commercial browsing in accordance with applicable laws.\n`;
  }
  if (pathname === "/privacy") {
    return `${base}\n## Privacy Policy\n${SITE_NAME} uses standard analytics and advertising partners. Contact [${SITE_EMAIL}](mailto:${SITE_EMAIL}) for privacy requests.\n`;
  }
  return base;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/.well-known/") ||
    pathname === "/robots.txt" ||
    pathname === "/llms.txt" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept") || "";
  const wantsMarkdown =
    accept.includes("text/markdown") || searchParams.get("format") === "markdown";

  if (wantsMarkdown) {
    return new NextResponse(buildMarkdown(pathname), {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        Link: LINK_HEADER,
      },
    });
  }

  const response = NextResponse.next();
  if (pathname === "/") {
    response.headers.set("Link", LINK_HEADER);
    response.headers.set("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

