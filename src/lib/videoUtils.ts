export type VideoPlatform = "youtube" | "vimeo" | "mp4" | "external";

export interface ParsedVideoInfo {
  platform: VideoPlatform;
  videoId?: string;
  embedUrl?: string;
  thumbnailUrl?: string;
}

/**
 * Extracts platform, embed URL, and thumbnail from YouTube, Vimeo, direct video, or generic links.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideoInfo {
  const url = (rawUrl || "").trim();
  if (!url) return { platform: "external" };

  // YouTube (watch, youtu.be, shorts, embed, live)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      platform: "youtube",
      videoId: id,
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    const id = vimeoMatch[1];
    return {
      platform: "vimeo",
      videoId: id,
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
    };
  }

  // Direct MP4 / WebM / MOV stream
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) {
    return {
      platform: "mp4",
      embedUrl: url,
    };
  }

  return {
    platform: "external",
    embedUrl: url,
  };
}
