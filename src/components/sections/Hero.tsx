import { useGSAP } from "@gsap/react";
import LetterGlitch from "../ui/LetterGlitch";
import { useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heroRef.current) return;

    gsap.set(heroRef.current, { transformStyle: "preserve-3d" });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "48% center",
          end: "85% center",
          scrub: true,
        },
      })
      .to(heroRef.current, {
        y: "150vh",
        rotateZ: 20,
        opacity: 0,
        scale: 0.95,
        ease: "none",
      });
  }, []);

  return (
    <div id="hero" className="w-full h-screen p-24">
      <div
        ref={heroRef}
        className="w-full h-screen border-4 border-primary rounded-[4rem]"
      >
        <LetterGlitch
          glitchColors={["#2b4539", "#61dca3", "#61b3dc"]}
          glitchSpeed={50}
          centerVignette={false}
          outerVignette={true}
          smooth={true}
        />
      </div>
    </div>
  );
};

export default Hero;
