export function getReelEmbedInfo(url) {
  if (!url) return { kind: 'video', src: '' };
  const trimmed = url.trim();

  // Direct uploaded or hosted video
  if (
    trimmed.startsWith('/uploads/') ||
    /\.(mp4|webm|mov)(\?.*)?$/i.test(trimmed)
  ) {
    return { kind: 'video', src: trimmed };
  }

  // YouTube / YouTube Shorts
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  // Instagram Reel / Post
  const igMatch = trimmed.match(
    /instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/
  );
  if (igMatch) {
    return {
      kind: 'iframe',
      src: `https://www.instagram.com/reel/${igMatch[1]}/embed/`,
    };
  }

  // Fallback external link
  return { kind: 'link', src: trimmed };
}
