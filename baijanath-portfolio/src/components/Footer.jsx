import { profile } from "@/data/profileData";
import { waLink } from "./whatsapp";

export default function Footer() {
  return (
    <footer className="bg-ink py-8 text-sm text-herb/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}. Languages: {profile.languages.join(", ")}.</p>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-turmeric-bright hover:underline">WhatsApp</a>
      </div>
    </footer>
  );
}
