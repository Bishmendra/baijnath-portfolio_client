import { qualifications } from "@/data/profileData";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="expertise" className="bg-forest text-herb">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Qualifications and core expertise</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {qualifications.map((q) => (
            <li key={q.title}>
              <Reveal>
                <div className="flex h-full items-start gap-4 rounded-xl border border-herb/15 bg-forest-light/60 p-5 transition hover:-translate-y-1">
                  <Icon name={q.icon} size={26} className="mt-0.5 shrink-0 text-turmeric-bright" />
                  <span className="font-medium leading-snug">{q.title}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
