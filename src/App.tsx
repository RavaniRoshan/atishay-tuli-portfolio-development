import { SmoothScroll } from "./components/SmoothScroll";
import { BackToTop } from "./components/BackToTop";
import { Cursor } from "./components/Cursor";
import { SectionDivider } from "./components/SectionDivider";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./sections/Hero";
import { Receipts } from "./sections/Receipts";
import { Featured } from "./sections/Featured";
import { Intro } from "./sections/Intro";
import { Currently } from "./sections/Currently";
import { Products } from "./sections/Products";
import { OpenSource } from "./sections/OpenSource";
import { GitHub } from "./sections/GitHub";
import { Projects } from "./sections/Projects";
import { ClientWorks } from "./sections/ClientWorks";
import { FigmaDesign } from "./sections/FigmaDesign";
import { CreativeCoding } from "./sections/CreativeCoding";
import { Visuals } from "./sections/Visuals";
import { VibeCoding } from "./sections/VibeCoding";
import { JustForFun } from "./sections/JustForFun";
import { LetsTalk } from "./sections/LetsTalk";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#09090B] text-zinc-100 overflow-x-hidden">
        <Cursor />
        <ScrollProgress />
        <main>
          <Hero />
          <Receipts />
          <Featured />
          <SectionDivider />
          <Intro />
          <Currently />
          <Products />
          <OpenSource />
          <GitHub />
          <Projects />
          <ClientWorks />
          <FigmaDesign />
          <CreativeCoding />
          <Visuals />
          <VibeCoding />
          <JustForFun />
          <LetsTalk />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </SmoothScroll>
  );
}
