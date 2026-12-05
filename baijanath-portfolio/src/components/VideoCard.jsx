"use client";
import { Play } from "lucide-react";
import { useVideo } from "./VideoModal";

export default function VideoCard({ video }) {
  const { open } = useVideo();
  const placeholder = video.youtubeId.startsWith("REPLACE");
  return (
    <button
      onClick={() => !placeholder && open(video)}
      className="group text-left transition-transform duration-200 hover:-translate-y-1"
      aria-label={`Play video: ${video.title}`}
    >
      <div className="relative aspect-video overflow-hidden rounded-lg bg-forest">
        {placeholder ? (
          <div className="flex h-full items-center justify-center p-3 text-center text-xs text-white/70">Add a YouTube ID in profileData.js</div>
        ) : (
          // Plain <img> keeps this a lightweight external thumbnail; no iframe loads until click.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" className="h-full w-full object-cover" />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-turmeric text-forest shadow-lg transition-transform group-hover:scale-110">
            <Play fill="currentColor" size={22} />
          </span>
        </span>
      </div>
      <p className="mt-3 font-display text-xl font-semibold text-forest">{video.title}</p>
      <p className="text-sm text-ink/70">{video.caption}</p>
    </button>
  );
}
