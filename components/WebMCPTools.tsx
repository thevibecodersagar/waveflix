"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextTool) => void;
  };
}

/**
 * Registers WebMCP tools with in-browser agents when navigator.modelContext is available.
 */
export default function WebMCPTools() {
  const router = useRouter();

  useEffect(() => {
    const nav = navigator as NavigatorWithModelContext;
    const register = nav.modelContext?.registerTool;
    if (typeof register !== "function") return;
    const win = window as Window & { __wfWebMCPRegistered?: boolean };
    if (win.__wfWebMCPRegistered) return;
    win.__wfWebMCPRegistered = true;

    try {
      register({
        name: "search_waveflix",
        description: "Search movies, TV shows, and anime on WaveFlix by title.",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Title or keyword to search for" },
          },
          required: ["query"],
        },
        execute: async (input) => {
          const query = String(input?.query || "").trim();
          if (!query) return { results: [] };
          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
          return res.json();
        },
      });

      register({
        name: "discover_waveflix",
        description: "Discover trending or popular movies, TV shows, and anime.",
        inputSchema: {
          type: "object",
          properties: {
            type: {
              type: "string",
              enum: ["movie", "tv"],
              description: "Media type to discover",
            },
            page: { type: "number", description: "Page number (default 1)" },
          },
        },
        execute: async (input) => {
          const type = input?.type === "tv" ? "tv" : "movie";
          const page = Number(input?.page) || 1;
          const res = await fetch(`/api/discover?type=${type}&page=${page}`);
          return res.json();
        },
      });

      register({
        name: "navigate_waveflix",
        description: "Navigate to a WaveFlix page such as /movies, /tv-shows, /anime, /ott, /about, /contact, or /terms.",
        inputSchema: {
          type: "object",
          properties: {
            path: { type: "string", description: "Target path starting with /" },
          },
          required: ["path"],
        },
        execute: (input) => {
          const path = String(input?.path || "/");
          if (path.startsWith("/")) router.push(path);
          return { navigatedTo: path };
        },
      });
    } catch {
      // Ignore duplicate registration or unsupported browser contexts
    }
  }, [router]);

  return null;
}

