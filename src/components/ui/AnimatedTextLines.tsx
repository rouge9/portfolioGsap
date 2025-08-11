import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

interface AnimatedTextLinesProps {
  text: string;
  className?: string;
}

export const AnimatedTextLines = ({
  text,
  className,
}: AnimatedTextLinesProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Explicitly type line param as string
  const lines: string[] = text
    .split("\n")
    .filter((line: string) => line.trim() !== "");

  useGSAP(() => {
    if (!containerRef.current || lineRefs.current.length === 0) return;
    if (lineRefs.current.length > 0) {
      gsap.set(lineRefs.current, { y: 0, opacity: 1 });
      gsap.from(lineRefs.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "back.out",
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom 60%",
        },
      });
    }
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line: string, index: number) => (
        <span
          key={index}
          ref={(el: HTMLSpanElement | null) => {
            lineRefs.current[index] = el; // Just assign, no return
          }}
          className="block leading-relaxed tracking-wide text-pretty"
        >
          {line}
        </span>
      ))}
    </div>
  );
};
