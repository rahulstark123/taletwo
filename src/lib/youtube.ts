/**
 * Turns a pasted YouTube link into the player address. Accepts watch, youtu.be, shorts, live and embed
 * links, with or without https://. Returns null for anything that is not a YouTube video.
 * Uses the privacy-enhanced embed domain, so YouTube sets no tracking cookies just by showing the player.
 */
export function youtubeEmbedUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") {
    id = url.pathname.slice(1).split("/")[0] ?? null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v");
    } else {
      const match = url.pathname.match(/^\/(embed|shorts|live)\/([^/?#]+)/);
      id = match ? match[2] : null;
    }
  }

  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
}
