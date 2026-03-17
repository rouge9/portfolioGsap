import { useGSAP } from "@gsap/react";
import LetterGlitch from "../ui/LetterGlitch";
import { useRef } from "react";
import gsap from "gsap";
import RotatingText from "../ui/RotatingText";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { useMediaQuery } from "react-responsive";
import { services, servicesDesc } from "@/constants";
import { Link } from "react-scroll";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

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
    <>
      {!isTablet ? (
        <div id="hero" className="w-full h-screen p-12 md:p-24">
          <div
            ref={heroRef}
            className="relative w-full h-screen border-4 border-primary rounded-[4rem] overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full">
              <LetterGlitch
                glitchColors={["#2b4539", "#61dca3", "#61b3dc"]}
                glitchSpeed={50}
                centerVignette={true}
                outerVignette={true}
                smooth={true}
              />
            </div>
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-xl md:text-5xl 2xl:text-7xl 3xl:text-8xl font-bold text-white flex items-center gap-4">
                  Hello, I'm a
                  <RotatingText
                    texts={services}
                    className="px-2 sm:px-2 md:px-3 bg-foreground text-primary overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
                    interval={3000}
                    stagger={0.08}
                    splitBy="chars"
                    animationType="slideUp"
                    duration={1}
                  />
                  Developer
                </h1>
              </div>

              <div className="text-xl md:text-2xl text-gray-300 max-w-3xl">
                <RotatingText
                  texts={servicesDesc}
                  interval={4000}
                  splitBy="words"
                  stagger={0.08}
                  animationType="fadeScale"
                  duration={1}
                />
              </div>

              <div className="flex space-x-4 md:mt-12">
                <InteractiveHoverButton className="border-2 border-primary px-6 py-4 text-2xl text-primary">
                  <Link to={"contact"} smooth offset={0} duration={2000}>
                    Contact Me
                  </Link>
                </InteractiveHoverButton>
                <InteractiveHoverButton
                  className="border-2 border-primary px-6 py-4 text-2xl text-primary"
                  download={true}
                >
                  <a
                    href={
                      "https://raw.githubusercontent.com/rouge9/Portfolio/main/assets/download/Resume%20.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    Resume
                  </a>
                </InteractiveHoverButton>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div id="hero" className="sticky z-0 top-0 w-full h-[700px] p-4">
          <div className="relative w-full h-full border-4 border-primary rounded-[4rem] overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
              <LetterGlitch
                glitchColors={["#2b4539", "#61dca3", "#61b3dc"]}
                glitchSpeed={50}
                centerVignette={true}
                outerVignette={true}
                smooth={true}
              />
            </div>
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-xl md:text-5xl 2xl:text-7xl 3xl:text-8xl font-bold text-white flex items-center gap-4">
                  Hello, I'm a
                  <RotatingText
                    texts={services}
                    className="px-2 sm:px-2 md:px-3 bg-foreground text-primary overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
                    interval={3000}
                    stagger={0.08}
                    splitBy="chars"
                    animationType="slideUp"
                    duration={1}
                  />
                  Developer
                </h1>
              </div>

              <div className="text-lg md:text-2xl text-gray-300 max-w-3xl">
                <RotatingText
                  texts={servicesDesc}
                  interval={4000}
                  splitBy="words"
                  stagger={0.08}
                  animationType="fadeScale"
                  duration={1}
                />
              </div>

              <div className="flex space-x-4 md:mt-12 scale-75">
                <InteractiveHoverButton className="border-2 border-primary px-2 py-0 text-2xl text-primary">
                  <Link to={"contact"} smooth offset={0} duration={2000}>
                    Contact Me
                  </Link>
                </InteractiveHoverButton>
                <InteractiveHoverButton
                  className="border-2 border-primary px-6 py-4 text-2xl text-primary"
                  download={true}
                >
                  <a
                    href={
                      "https://raw.githubusercontent.com/rouge9/Portfolio/main/assets/download/Resume%20.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    Resume
                  </a>
                </InteractiveHoverButton>
              </div>
              <div className="flex space-x-4 md:mt-12">
                <p className="text-sm text-gray-300">
                  For a better experience, use a larger screen
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;
