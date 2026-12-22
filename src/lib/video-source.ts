import { youtubeEmbedUrl } from "@/lib/youtube";

/**
 * What kind of player a pasted link needs.
 * - "embed": a player page we can show inside the room (YouTube, Vimeo, Dailymotion, Google Drive).
 * - "file": a direct video or audio file the browser plays itself.
 * - "external": any other page. Those sites block playing inside another app, so it opens in a new tab.
 */
export type VideoSource =
  | { kind: "embed"; src: string; provider: string; originalUrl: string }
  | { kind: "file"; src: string; originalUrl: string }
  | { kind: "external"; url: string };

const FILE_EXTENSIONS = /\.(mp4|webm|ogg|ogv|mov|m4v|mp3|m4a|wav)$/i;

function parseUrl(input: string): URL | null {
  const raw = input.trim();
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

/** Works out how to play one pasted link. Returns null when the text is not a web link at all. */
export function resolveVideoSource(input: string): VideoSource | null {
  const url = parseUrl(input);
  if (!url) return null;
  const originalUrl = url.toString();
  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, "");

  const youtube = youtubeEmbedUrl(originalUrl);
  if (youtube) return { kind: "embed", src: youtube, provider: "YouTube", originalUrl };

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match = url.pathname.match(/(\d{6,})/);
    if (match) return { kind: "embed", src: `https://player.vimeo.com/video/${match[1]}`, provider: "Vimeo", originalUrl };
  }

  if (host === "dailymotion.com" || host === "dai.ly") {
    const match = host === "dai.ly" ? url.pathname.match(/^\/([A-Za-z0-9]+)/) : url.pathname.match(/\/video\/([A-Za-z0-9]+)/);
    if (match) return { kind: "embed", src: `https://www.dailymotion.com/embed/video/${match[1]}`, provider: "Dailymotion", originalUrl };
  }

  if (host === "drive.google.com") {
    const match = url.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
    if (match) return { kind: "embed", src: `https://drive.google.com/file/d/${match[1]}/preview`, provider: "Google Drive", originalUrl };
  }

  if (FILE_EXTENSIONS.test(url.pathname)) return { kind: "file", src: originalUrl, originalUrl };

  return { kind: "external", url: originalUrl };
}
