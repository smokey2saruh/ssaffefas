import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CONTAINERS } from "@/lib/containers";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = [
          { path: "/", priority: "1.0", changefreq: "weekly" as const },
          { path: "/katalog", priority: "0.9", changefreq: "daily" as const },
          { path: "/ueber-uns", priority: "0.6", changefreq: "monthly" as const },
          { path: "/kontakt", priority: "0.6", changefreq: "monthly" as const },
          ...CONTAINERS.map((c) => ({ path: `/container/${c.id}`, priority: "0.8", changefreq: "weekly" as const })),
        ];
        const urls = paths.map((p) =>
          `  <url>\n    <loc>${BASE_URL}${p.path}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
