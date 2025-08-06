import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import ScrollFloat from "../ui/ScrollFloat";
import { AnimatedTextLines } from "../ui/AnimatedTextLines";
import AnimatedHeaderSection from "../ui/AnimatedHeaderSection";

const About = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const text = `Hello! I’m Dumeme,
a multidisciplinary digital designer
with ten years of experience
in the creative industry.`;
  const aboutText = `With a strong background in design and development, I
collaborate remotely with cross-functional teams to craft
compelling experiences that drive meaningful engagement.
Want to know more about me? click the link below`;

  useGSAP(() => {
    if (!boxRef.current) return;

    gsap.set(boxRef.current, {
      transformStyle: "preserve-3d",
      willChange: "transform, opacity",
    });

    gsap.fromTo(
      boxRef.current,
      {
        y: "70vh",
        scale: 0.9,
        rotateZ: -10,
        opacity: 0,
      },
      {
        y: 0,
        scale: 1,
        rotateZ: 0,
        scrollTrigger: {
          trigger: boxRef.current,
          start: "-80% bottom",
          end: "-20% 85%",
          scrub: true,
        },
        ease: "none",
      }
    );

    gsap.set(imageRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imageRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: imageRef.current,
        scrub: true,
        // markers: true,
        end: "bottom center",
      },
    });
  }, []);

  return (
    <div
      id="about"
      ref={boxRef}
      className="bg-background w-full p-16 rounded-t-[6rem]"
    >
      <div className="w-full rounded-4xl border-2 border-muted p-24">
        {/* <div className="h-screen"></div> */}

        <div className="flex justify-between">
          <div className="w-1/2">
            {text?.split("\n").map((line, index) => (
              <AnimatedTextLines
                key={index}
                text={line}
                className={"text-5xl value-text-responsive"}
              />
            ))}
          </div>
          <div className="flex flex-col justify-between items-end">
            <AnimatedTextLines
              text={"About"}
              className={"text-8xl font-semibold text-foreground"}
            />
            {/* <h1 className="text-8xl font-semibold text-foreground">About </h1> */}
            {/* <img src="/hazard.svg" alt="man" className="w-md" /> */}
          </div>
        </div>

        <hr className="border-muted my-10" />

        <div className="flex justify-between">
          <div className="text-2xl">
            {aboutText?.split("\n").map((line, index) => (
              <AnimatedTextLines
                key={index}
                text={line}
                className={"value-text-responsive"}
              />
            ))}
          </div>
          <img
            ref={imageRef}
            src="/frame.avif"
            alt="man"
            className="w-sm rounded-3xl"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
