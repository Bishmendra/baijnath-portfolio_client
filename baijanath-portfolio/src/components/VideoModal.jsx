"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";

const Ctx = createContext({ open: () => {} });
export const useVideo = () => useContext(Ctx);

// One reusable modal for every video. The iframe mounts only after a card is clicked.
export function VideoProvider({ children }) {
  const [video, setVideo] = useState(null);
  const close = useCallback(() => setVideo(null), []);

  useEffect(() => {
    if (!video) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [video, close]);

  return (
    <Ctx.Provider value={{ open: setVideo }}>
      {children}
      {video && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={close} role="dialog" aria-modal="true" aria-label={video.title}>
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between text-white">
              <p className="font-display text-xl">{video.title}</p>
              <button onClick={close} aria-label="Close video" className="rounded-full p-2 hover:bg-white/10"><X /></button>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
