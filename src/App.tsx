import gsap from "gsap";
import Hero from "./components/sections/Hero";
import NavBar from "./components/shared/NavBar";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import About from "./components/sections/About";
import ServiceSummary from "./components/sections/ServiceSummary";
import Works from "./components/sections/Works";
import ContactSummary from "./components/sections/ContactSummary";
import Experiance from "./components/sections/Experiance";
import Footer from "./components/sections/Footer";
import Skills from "./components/sections/Skills";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 2,
      effects: true,
    });
  });

  return (
    <main className="">
      <NavBar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="bg-foreground">
            <Hero />
            <About />
          </div>
          <ServiceSummary />
          <Works />
          <Experiance />
          <Skills />
          <ContactSummary />
          <Footer />
        </div>
      </div>
    </main>
  );
}

export default App;
