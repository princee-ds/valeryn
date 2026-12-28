import { Analytics } from "@vercel/analytics/react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Services from "./components/Services";
import SupportTiers from "./components/SupportTiers";
import Experience from "./components/Experience";
import Why from "./components/Why";
import SoftwareStack from "./components/SoftwareStack";
import Approach from "./components/Approach";
import Founder from "./components/Founder";
import Partnership from "./components/Partnership";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useLenis, useRevealObserver } from "./hooks";

export default function App() {
  useLenis();
  useRevealObserver();
  return (
    <>
      <a
        href="#about"
        className="fixed left-4 top-4 z-[70] inline-flex min-h-[44px] -translate-y-24 items-center bg-champagne px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-black transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Services />
        <SupportTiers />
        <Experience />
        <Why />
        <SoftwareStack />
        <Approach />
        <Founder />
        <Partnership />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
