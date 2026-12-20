import { html } from "./deck";

// Client-facing website proposal, served as a standalone full-screen slideshow.
export const dynamic = "force-static";

export function GET() {
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow" },
  });
}
