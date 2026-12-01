import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import ForFirms from "@/components/ForFirms";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";

// Order: show the work first, then what a firm gets, how it goes, and who I am (for agencies)
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CaseStudy />
        <ForFirms />
        <Process />
        <About />
      </main>
      <Contact />
    </>
  );
}
