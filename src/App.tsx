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
import { useState } from "react";
import Loader from "./components/ui/Loader";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 2,
      effects: true,
    });
  });

  return (
    <main className="">
      {/* {isLoading && <Loader onLoadingComplete={handleLoadingComplete} />} */}
      {/* {!isLoading && <NavBar />} */}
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
