import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Work } from "@/components/Work";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
