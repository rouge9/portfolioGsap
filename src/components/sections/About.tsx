import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { AnimatedTextLines } from "../ui/AnimatedTextLines";
import { aboutText, text } from "@/constants";
import { useMediaQuery } from "react-responsive";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { Link } from "react-scroll";

const About = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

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
      },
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
    <>
      {!isTablet ? (
        <div
          id="about"
          ref={boxRef}
          className="bg-background w-full p-16 rounded-t-[6rem]"
        >
          <div className="w-full rounded-4xl border-2 border-muted p-24">
            <div className="flex justify-between">
              <div className="w-1/2">
                {text?.split("\n").map((line, index) => (
                  <AnimatedTextLines
                    key={index}
                    text={line}
                    className={
                      "text-xl md:text:2xl lg:text-4xl 3xl:text-5xl text-foreground"
                    }
                  />
                ))}
              </div>
              <div className="flex flex-col justify-between items-end">
                <AnimatedTextLines
                  text={"About"}
                  className={
                    "text-xl md:text:4xl lg:text-7xl 3xl:text-8xl font-semibold text-foreground"
                  }
                />
              </div>
            </div>

            <hr className="border-muted my-10" />

            <div className="flex justify-between">
              <div className="flex flex-col justify-between items-start">
                <div className="text-2xl">
                  {aboutText?.split("\n").map((line, index) => (
                    <AnimatedTextLines
                      key={index}
                      text={line}
                      className={
                        "text-lg md:text-xl lg:text-2xl 3xl:text-3xl text-foreground"
                      }
                    />
                  ))}
                </div>
                <InteractiveHoverButton className="border-2 border-primary px-6 py-4 text-2xl text-primary">
                  <Link to={"contact"} smooth offset={0} duration={2000}>
                    Contact Me
                  </Link>
                </InteractiveHoverButton>
              </div>
              <img
                ref={imageRef}
                src="/photo.jpg"
                alt="man"
                className="w-xs 3xl:w-sm h-[500px] rounded-3xl"
              />
            </div>
          </div>
        </div>
      ) : (
        <div
          id="about"
          className="relative z-10 bg-background w-full p-4 -mt-20 rounded-t-[3rem]"
        >
          <div className="w-full rounded-4xl border-2 border-muted p-4 md:p-24">
            {/* <div className="h-screen"></div> */}

            <div className="flex justify-between">
              <div className="w-1/2">
                {text?.split("\n").map((line, index) => (
                  // <AnimatedTextLines
                  //   key={index}
                  //   text={line}
                  //   className={
                  //     "text-sm md:text:2xl lg:text-4xl 3xl:text-5xl text-foreground"
                  //   }
                  // />
                  <p
                    key={index}
                    className={
                      "text-sm md:text:2xl lg:text-4xl 3xl:text-5xl text-foreground"
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
              <div className="flex flex-col justify-between items-end">
                {/* <AnimatedTextLines
                  text={"About"}
                  className={
                    "text-xl md:text:4xl lg:text-7xl 3xl:text-8xl font-semibold text-foreground"
                  }
                /> */}
                <p className="text-xl md:text:4xl lg:text-7xl 3xl:text-8xl font-semibold text-foreground">
                  About
                </p>
              </div>
            </div>

            <hr className="border-muted my-1 md:my-10" />

            <div className="flex justify-between">
              <div className="text-2xl">
                {aboutText?.split("\n").map((line, index) => (
                  // <AnimatedTextLines
                  //   key={index}
                  //   text={line}
                  //   className={
                  //     "text-sm md:text-xl lg:text-2xl 3xl:text-3xl text-foreground"
                  //   }
                  // />
                  <p
                    key={index}
                    className={
                      "text-sm md:text-xl lg:text-2xl 3xl:text-3xl text-foreground"
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
              {/* <img
                src="/frame.avif"
                alt="man"
                className="w-xs 3xl:w-sm rounded-3xl"
              /> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default About;
