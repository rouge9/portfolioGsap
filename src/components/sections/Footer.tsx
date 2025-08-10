import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { Link } from "react-scroll";
import ScrambledText from "../ui/ScrambledText";
import { email, navLinks, socials } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const footer = footerRef.current;
    if (!footer) return;

    gsap.set(footer, { yPercent: 0 });

    ScrollTrigger.create({
      trigger: ".footer-section",
      start: "top bottom",
      end: "top bottom",
      scrub: true,
      onUpdate: () => {
        gsap.to(footer, {
          yPercent: 0,
          // overwrite: "auto",
          duration: 0.5,
          ease: "power4.inOut",
        });
      },
    });
  }, []);

  return (
    // <div className="h-screen">
    <footer className="bg-foreground footer-section h-screen flex flex-col px-24 py-4">
      <div
        ref={footerRef}
        className="flex flex-col items-center justify-center h-full"
      >
        <div className="relative mb-12">
          <div className="text-primary text-[20vh] font-black tracking-tighter leading-none origin-center scale-y-[1]">
            CONTACT ME
          </div>
          <div className="text-primary text-[20vh] font-black tracking-tighter leading-none origin-center scale-y-[-1]">
            CONTACT ME
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <InteractiveHoverButton className="border-2 border-primary px-10 py-4 text-2xl text-primary">
              <a
                href={`mailto:${email}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Email Me
              </a>
            </InteractiveHoverButton>
          </div>
        </div>
        <div className="flex text-lg md:text-xl lg:text-2xl">
          {navLinks.map((section, index) => (
            <div key={index} className="flex items-center">
              <Link
                className="transition-all duration-300 cursor-pointer hover:text-primary/80 capitalize"
                to={`${section}`}
                smooth
                offset={0}
                duration={2000}
              >
                <ScrambledText
                  className="scrambled-text-demo text-primary"
                  radius={100}
                  duration={1.2}
                  speed={0.5}
                  scrambleChars={".:"}
                >
                  {section}
                </ScrambledText>
              </Link>

              {index < navLinks.length - 1 && (
                <span className="mx-4 text-primary text-sm">•</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-end justify-between ">
        <div className="font-light flex flex-col items-center justify-center">
          <p className="tracking-wider text-primary">
            designed and developed by rouge9
          </p>
          <p className="tracking-wider text-primary">
            copyright © {new Date().getFullYear()}
          </p>
        </div>
        <div className="font-light">
          <p className="tracking-wider text-foreground/50">Social Media</p>
          <div className="flex flex-wrap md:flex-row gap-x-2">
            {socials.map((social, index) => (
              <Link
                key={index}
                to={`${social.href}`}
                smooth
                offset={0}
                duration={2000}
                className="text-lg cursor-pointer leading-loose tracking-widest text-primary uppercase hover:text-primary/80 transition-colors duration-300"
              >
                {"{ "}
                {social.name}
                {" }"}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
    // </div>
  );
}
