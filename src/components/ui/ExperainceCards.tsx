import { Badge } from "@/components/ui/badge";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { experianceData } from "@/constants";

type ExperianceCardsProps = {
  sectionRef: React.RefObject<HTMLElement>;
};
export default function ExperainceCards({ sectionRef }: ExperianceCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<HTMLDivElement[]>([]);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    // Pin only the outer container
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 10%",
      end: `+=${experianceData.length * 120}%`, // longer scroll range
      scrub: true,
      pin: true,
    });

    // IMAGE + BG TIMELINE
    const tlImages = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 10%",
        end: `+=${experianceData.length * 120}%`,
        scrub: true,
      },
    });

    experianceData.forEach((slide, i) => {
      gsap.set(imageRefs.current[i], {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
        opacity: 0,
      });

      // Background first
      // tlImages.to(containerRef.current, {
      //   backgroundColor: slide.bg,
      //   ease: "power2.inOut",
      // });

      // if (!sectionRef.current) return; // or skip animation until ready

      // tlImages.to(sectionRef.current!, {
      //   backgroundColor: slide.bg,
      //   ease: "power2.inOut",
      // });

      // Then image
      tlImages.to(
        imageRefs.current[i],
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 1,
          duration: 1.2, // slower image reveal
          ease: "power3.out",
        },
        ">-0.5"
      ); // overlap for smooth flow

      if (i < experianceData.length - 1) {
        tlImages.to(
          imageRefs.current[i],
          {
            opacity: 0,
            duration: 0.8,
          },
          ">0.2"
        );
      }
    });

    // TEXT TIMELINE
    const tlTexts = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 10%",
        end: `+=${experianceData.length * 120}%`,
        scrub: true,
      },
    });

    experianceData.forEach((_, i) => {
      gsap.set(textRefs.current[i], { opacity: 0 });

      tlTexts.to(
        textRefs.current[i],
        {
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        i === 0 ? 0 : ">-0.6"
      ); // sync with images

      if (i < experianceData.length - 1) {
        tlTexts.to(
          textRefs.current[i],
          {
            opacity: 0,
            duration: 0.1,
          },
          ">0.2"
        );
      }
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[700px] p-6 rounded-2xl border-2 border-gray-600 overflow-hidden"
    >
      {/* <h1 className="sr-only text-7xl">Experiance</h1> */}
      {/* LEFT COLUMN: STACKED TEXT */}
      <div className="relative h-full flex items-center justify-center">
        {experianceData.map((item, index) => (
          <div
            key={index}
            ref={(el) => (textRefs.current[index] = el!)}
            className="absolute top-0 left-0 w-full h-full flex flex-col justify-between max-w-xl"
          >
            <div></div>
            <div className="">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <Badge
                  variant="outline"
                  className={`border-gray-600 ${item?.textColor} bg-transparent px-4 py-2 text-sm font-medium rounded-full`}
                >
                  {item?.field}
                </Badge>
              </div>
              <div
                className={`${item?.textColorMuted} text-2xl font-mono mt-4`}
              >
                {index + 1} -- {experianceData.length}
              </div>
              <h1 className={`${item?.textColor} text-6xl font-bold mt-4`}>
                {item.title}
              </h1>
              <p className={`${item?.textColorMuted} text-xl mt-4`}>
                {item.description}
              </p>
            </div>
            <div className="mt-8 flex gap-4 items-center">
              <Badge
                variant="outline"
                className="border-gray-600 text-foreground bg-transparent px-4 py-2 rounded-full"
              >
                {item?.year}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT COLUMN: STACKED IMAGES */}
      <div className="relative h-full rounded-2xl overflow-hidden">
        {experianceData.map((item, index) => (
          <div
            key={index}
            ref={(el) => (imageRefs.current[index] = el!)}
            className="absolute inset-0 image-clip"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
