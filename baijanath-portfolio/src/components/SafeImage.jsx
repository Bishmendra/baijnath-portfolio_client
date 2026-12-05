"use client";
import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

// Fixed-ratio wrapper prevents layout shift. Shows a placeholder if the .webp file is not added yet.
export default function SafeImage({ src, alt, ratio = "4/3", priority = false, sizes = "(min-width:1024px) 33vw, 100vw", className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-herb-deep ${className}`} style={{ aspectRatio: ratio }}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-xs text-forest/60">
          <ImageIcon size={28} aria-hidden />
          <span>Add image at<br /><code className="break-all">{src}</code></span>
        </div>
      ) : (
        <Image
          src={src} alt={alt} fill sizes={sizes}
          priority={priority} loading={priority ? "eager" : "lazy"}
          className="object-cover" onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
