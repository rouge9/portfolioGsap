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
          {/* Wrap ContactSummary with ref */}
          <ContactSummary />

          {/* Sticky footer fixed at bottom, no animation */}
          <div className="bottom-0 left-0 right-0  bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg -z-10 h-screen">
            I am a sticky footer that slides up!
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
