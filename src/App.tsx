import gsap from "gsap";
import Hero from "./components/sections/Hero";
import NavBar from "./components/shared/NavBar";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";
import About from "./components/sections/About";
import ServiceSummary from "./components/sections/ServiceSummary";
import Works from "./components/sections/Works";
import ContactSummary from "./components/sections/ContactSummary";
import Experiance from "./components/sections/Experiance";
import Footer from "./components/sections/Footer";
import Skills from "./components/sections/Skills";
import { useEffect, useState } from "react";
import Loader from "./components/ui/Loader";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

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

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  const isMobile = useMediaQuery({
    query: "(max-width: 640px)",
  });

  useEffect(() => {
    if (isTablet && isLoading) {
      setIsLoading(false);
    }
  }, [isTablet, isLoading]);

  useEffect(() => {
    document.body.style.overflow = isLoading && !isTablet ? "hidden" : "";
  }, [isLoading, isTablet]);

  return (
    <main className="">
      {!isTablet && isLoading && (
        <Loader onLoadingComplete={handleLoadingComplete} />
      )}
      {!isLoading && <NavBar />}
      <div id="smooth-wrapper" className="">
        <div id="smooth-content">
          <div className="bg-foreground">
            <Hero />
            <About />
          </div>
          {!isMobile && <ServiceSummary />}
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
