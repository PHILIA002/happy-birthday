export type Platform = "youtube" | "soop";

export type VideoItem = {
  id: string;
  platform: Platform;
  originalUrl: string;
  videoId: string;
  embedUrl: string;
};

export function parseVideoUrl(url: string): VideoItem | null {
  try {
    const parsed = new URL(url.trim());
    const hostname = parsed.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    let platform: Platform;
    let videoId = "";

    if (
      ["youtube.com", "m.youtube.com", "youtu.be"].includes(hostname)
    ) {
      platform = "youtube";

      if (hostname === "youtu.be") {
        videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
      } else {
        videoId =
          parsed.searchParams.get("v") ??
          parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ??
          "";
      }

      if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;

      return {
        id: crypto.randomUUID(),
        platform,
        originalUrl: url.trim(),
        videoId,
        embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`,
      };
    }

    if (
      ["vod.sooplive.co.kr", "vod.sooplive.com", "vod.afreecatv.com"].includes(hostname)
    ) {
      platform = "soop";
      videoId = parsed.pathname.match(/(?:player\/)?(\d{5,})/)?.[1] ?? "";

      if (!videoId) return null;

      return {
        id: crypto.randomUUID(),
        platform,
        originalUrl: url.trim(),
        videoId,
        embedUrl: `https://vod.sooplive.co.kr/player/${videoId}/embed`,
      };
    }

    return null;
  } catch {
    return null;
  }
}
