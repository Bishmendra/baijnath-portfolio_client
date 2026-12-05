import { leadership } from "@/data/profileData";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Leadership() {
  return (
    <section id="leadership" className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
      <Reveal>
        <h2 className="font-display text-4xl font-bold text-forest sm:text-5xl">Leadership and policy roles</h2>
        <p className="mt-3 max-w-2xl text-ink/75">Public service and institutional leadership shaping health policy in Koshi Province.</p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {leadership.map((r, i) => (
          <Reveal key={r.title} className={i === 0 ? "md:col-span-2" : ""}>
            <article className={`h-full rounded-xl border border-forest/10 p-6 transition hover:-translate-y-1 hover:shadow-lg ${i === 0 ? "bg-forest text-herb" : "bg-white"}`}>
              <Icon name={r.icon} size={28} className={i === 0 ? "text-turmeric-bright" : "text-turmeric"} />
              <h3 className="mt-3 font-display text-2xl font-semibold">{r.title}</h3>
              <p className={`mt-2 ${i === 0 ? "text-herb/85" : "text-ink/75"}`}>{r.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
