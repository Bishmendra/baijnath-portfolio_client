import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import Skills from "@/components/Skills";
import MediaSection from "@/components/MediaSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { mediaSections } from "@/data/profileData";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Leadership />
        <Skills />
        {mediaSections.map((s, i) => (
          <MediaSection key={s.id} section={s} tinted={i % 2 === 0} />
        ))}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
