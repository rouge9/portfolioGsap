import gsap from "gsap";
import Hero from "./components/sections/Hero";
import NavBar from "./components/shared/NavBar";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import About from "./components/sections/About";
import ServiceSummary from "./components/sections/ServiceSummary";
import Works from "./components/sections/Works";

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
          <div
            id="service"
            className="flex items-center justify-center h-screen"
          >
            <h1 className="text-3xl font-bold underline">Hello world!</h1>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
