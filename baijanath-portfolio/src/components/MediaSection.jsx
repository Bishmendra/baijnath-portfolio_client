import SafeImage from "./SafeImage";
import VideoCard from "./VideoCard";
import Reveal from "./Reveal";

// Shared layout for Training, Works and Awards.
export default function MediaSection({ section, tinted }) {
  const { id, title, intro, highlights, images, videos } = section;
  return (
    <section id={id} className={tinted ? "bg-herb-deep" : "bg-herb"}>
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-forest sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-ink/75">{intro}</p>
        </Reveal>

        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <Reveal key={h.value + h.label}>
              <div className="h-full border-t-4 border-turmeric bg-white p-5 shadow-sm">
                <dt className="font-display text-3xl font-bold text-forest">{h.value}</dt>
                <dd className="mt-1 text-sm text-ink/75">{h.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>

        {/* Photos: below the fold, so lazy-loaded */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <SafeImage src={img.src} alt={img.alt} ratio="4/3" />
              <figcaption className="p-3 text-sm text-ink/75">{img.caption}</figcaption>
            </figure>
          ))}
        </div>

        {videos.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => <VideoCard key={v.youtubeId + v.title} video={v} />)}
          </div>
        )}
      </div>
    </section>
  );
}
