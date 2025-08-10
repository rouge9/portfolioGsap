import { useGSAPRotatingText } from "@/hooks/useGSAPRotatingText";
import { cn } from "@/lib/utils";

interface GSAPRotatingTextProps {
  texts: string[];
  className?: string;
  duration?: number;
  interval?: number;
  stagger?: number;
  splitBy?: "chars" | "words" | "lines";
  animationType?: "slideUp" | "fadeScale" | "rotateIn" | "glitch";
  loop?: boolean;
  autoPlay?: boolean;
}

const RotatingText = ({
  texts,
  className,
  duration = 0.8,
  interval = 3000,
  stagger = 0.05,
  splitBy = "chars",
  animationType = "slideUp",
  loop = true,
  autoPlay = true,
}: GSAPRotatingTextProps) => {
  const { containerRef } = useGSAPRotatingText({
    texts,
    duration,
    interval,
    stagger,
    splitBy,
    animationType,
    loop,
    autoPlay,
  });

  return (
    <span
      ref={containerRef}
      className={cn("inline-block overflow-hidden", className)}
      style={{ minHeight: "1em" }}
    />
  );
};

export default RotatingText;
