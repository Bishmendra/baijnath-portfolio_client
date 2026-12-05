"use client";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { profile } from "@/data/profileData";
import { waLink } from "./whatsapp";

const links = [
  ["Leadership", "#leadership"], ["Expertise", "#expertise"], ["Training", "#training"],
  ["Works", "#works"], ["Awards", "#awards"], ["Contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-herb/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-2xl font-bold text-forest">{profile.name}</a>
        <ul className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-turmeric">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-herb hover:bg-forest-light">
            <MessageCircle size={16} aria-hidden /> WhatsApp
          </a>
          <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-forest/10 bg-herb px-5 py-3 lg:hidden">
          {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2 font-medium">{l}</a></li>)}
        </ul>
      )}
    </header>
  );
}
