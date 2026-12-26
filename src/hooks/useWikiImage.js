import { useEffect, useState } from "react";

// Wikimedia only serves standard thumbnail widths: 330, 500, 960, 1280, 1920
const cache = new Map();
const resize = (url, w) => url.replace(/\/\d+px-/, `/${w}px-`);

// Returns [bigImage, smallFallback] for a Wikipedia article title
export function useWikiImage(title, width = 960) {
  const key = `${title}|${width}`;
  const [pair, setPair] = useState(() => cache.get(key) || [null, null]);

  useEffect(() => {
    if (!title) return;
    if (cache.has(key)) { setPair(cache.get(key)); return; }
    let alive = true;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        const thumb = j.thumbnail && j.thumbnail.source;
        const base = thumb || (j.originalimage && j.originalimage.source) || null;
        if (!base) return;
        const result = [thumb ? resize(thumb, width) : base, base];
        cache.set(key, result);
        if (alive) setPair(result);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [key, title, width]);

  return pair;
}
