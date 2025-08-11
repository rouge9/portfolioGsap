import { useRef } from "react";
import Marquee from "../ui/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];
  const items2 = [
    "contact me",
    "contact me",
    "contact me",
    "contact me",
    "contact me",
  ];
  const isMobile = useMediaQuery({ query: "(max-width: 640px)" });

  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        // pinSpacing: true,
      },
    });
  }, []);
  return (
    <>
      {isMobile ? (
        <section
          id="contact"
          className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
        >
          <Marquee items={items} />
          <div className="overflow-hidden font-light text-center text-5xl sm:contact-text-responsive">
            <p>
              “ Let’s build a <br />
              <span className="font-normal">memorable</span> &{" "}
              <span className="italic">inspiring</span> <br />
              applications <span className="text-gold">together</span> “
            </p>
          </div>
          <Marquee
            items={items2}
            reverse={true}
            className="text-foreground bg-transparent border-y-2"
            iconClassName="stroke-gold stroke-2 text-primary"
            // icon="material-symbols-light:square"
          />
        </section>
      ) : (
        <section
          id="contact"
          ref={containerRef}
          className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
        >
          <Marquee items={items} />
          <div className="overflow-hidden font-light text-center text-5xl sm:contact-text-responsive">
            <p>
              “ Let’s build a <br />
              <span className="font-normal">memorable</span> &{" "}
              <span className="italic">inspiring</span> <br />
              applications <span className="text-gold">together</span> “
            </p>
          </div>
          <Marquee
            items={items2}
            reverse={true}
            className="text-foreground bg-transparent border-y-2"
            iconClassName="stroke-gold stroke-2 text-primary"
            // icon="material-symbols-light:square"
          />
        </section>
      )}
    </>
  );
};

export default ContactSummary;
