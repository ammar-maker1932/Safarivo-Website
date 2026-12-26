import { useState } from "react";
import { useWikiImage } from "../hooks/useWikiImage.js";

export default function Photo({ src, wiki, tone, alt = "", width = 960, className = "", children }) {
  const [big, small] = useWikiImage(src ? null : wiki, width);
  const [failed, setFailed] = useState(false);
  const url = src || (failed ? small : big);
  return (
    <div className={`photo ${className}`} style={{ background: tone || "#cfd8dc" }}>
      {url && <img src={url} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
      {children}
    </div>
  );
}
