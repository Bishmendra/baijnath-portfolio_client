import { Leaf, Flower2, HeartPulse, Sparkles, Award, ShieldCheck, MapPin, Languages, MessageCircle } from "lucide-react";
import { profile } from "@/data/profileData";
import SafeImage from "./SafeImage";
import { waLink } from "./whatsapp";

// Icons placed evenly around the orbit ring.
const orbitIcons = [
  [Leaf, "Herbs"], [Flower2, "Yoga"], [HeartPulse, "Public health"],
  [Sparkles, "Holistic wellness"], [Award, "Leadership"], [ShieldCheck, "Prevention"],
];

function Orbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* ring */}
      <div className="absolute inset-[6%] rounded-full border-2 border-dashed border-turmeric/60" />
      {/* rotating layer */}
      <div className="orbit-ring absolute inset-[6%]">
        {orbitIcons.map(([Icon, label], i) => {
          const a = (i / orbitIcons.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <div key={label} className="absolute" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, transform: "translate(-50%,-50%)" }}>
              {/* counter-rotation keeps each badge upright */}
              <span className="orbit-badge flex h-12 w-12 items-center justify-center rounded-full bg-forest text-turmeric-bright shadow-lg sm:h-14 sm:w-14" title={label}>
                <Icon size={24} aria-label={label} />
              </span>
            </div>
          );
        })}
      </div>
      {/* portrait */}
      <div className="absolute inset-[22%] overflow-hidden rounded-full border-4 border-herb shadow-xl">
        <SafeImage src={profile.heroImage} alt={`Portrait of ${profile.name}`} ratio="1/1" priority sizes="260px" className="h-full w-full" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-b from-herb to-herb-deep">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-forest sm:text-6xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-4 font-display text-2xl text-turmeric sm:text-3xl">{profile.roles.join(" | ")}</p>
          <p className="mt-3 max-w-xl text-ink/80">{profile.experience}.</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/70">
            <span className="inline-flex items-center gap-1"><MapPin size={14} aria-hidden /> {profile.location}</span>
            <span className="inline-flex items-center gap-1"><Languages size={14} aria-hidden /> {profile.languages.join(", ")}</span>
          </p>
          <blockquote className="mt-8 max-w-xl border-l-4 border-turmeric pl-5 font-display text-xl italic leading-relaxed text-forest">
            {profile.vision}
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-semibold text-herb hover:bg-forest-light">
              <MessageCircle size={18} aria-hidden /> Message on WhatsApp
            </a>
            <a href="#training" className="rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest hover:bg-forest hover:text-herb">
              Explore training programs
            </a>
          </div>
        </div>
        <Orbit />
      </div>
    </section>
  );
}
