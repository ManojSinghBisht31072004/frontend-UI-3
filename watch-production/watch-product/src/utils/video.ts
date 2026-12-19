export function getEmbedInfo(rawUrl: string): {
  type: 'youtube' | 'vimeo' | 'direct' | 'none';
  embedUrl: string;
} {
  const url = rawUrl.trim();
  if (!url) {
    return { type: 'none', embedUrl: '' };
  }

  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      if (id) {
        return {
          type: 'youtube',
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0`,
        };
      }
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      if (id) {
        return {
          type: 'youtube',
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0`,
        };
      }
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const id = segments[segments.length - 1];
      if (id && /^\d+$/.test(id)) {
        return {
          type: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${encodeURIComponent(id)}`,
        };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { type: 'direct', embedUrl: url };
    }
  } catch {
    return { type: 'none', embedUrl: '' };
  }

  return { type: 'none', embedUrl: '' };
}
