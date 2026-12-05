"use client";
import { useState } from "react";
import { MessageCircle, MapPin, Languages } from "lucide-react";
import { inquiryTopics, profile } from "@/data/profileData";
import { waLink } from "./whatsapp";

export default function Contact() {
  const [topic, setTopic] = useState(inquiryTopics[0]);
  return (
    <section id="contact" className="bg-forest text-herb">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center lg:py-24">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Connect on WhatsApp</h2>
        <p className="mx-auto mt-3 max-w-xl text-herb/80">Choose a topic and your message is pre-filled for you.</p>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Inquiry topic">
          {inquiryTopics.map((t) => (
            <button
              key={t.id} role="radio" aria-checked={topic.id === t.id} onClick={() => setTopic(t)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${topic.id === t.id ? "border-turmeric-bright bg-turmeric-bright text-forest" : "border-herb/40 hover:bg-herb/10"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-xl rounded-lg bg-forest-light/70 p-4 italic text-herb/90">“{topic.message}”</p>

        <a href={waLink(topic.message)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-turmeric-bright px-8 py-4 font-semibold text-forest transition hover:-translate-y-0.5 hover:shadow-xl">
          <MessageCircle aria-hidden /> Open WhatsApp chat
        </a>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-herb/80">
          <span className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden /> {profile.location}</span>
          <span className="inline-flex items-center gap-2"><Languages size={16} aria-hidden /> {profile.languages.join(", ")}</span>
        </div>
      </div>
    </section>
  );
}
