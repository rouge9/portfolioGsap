import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Counter from "./Counter";
import LoadingBars from "./LoadingBars";

interface LoaderProps {
  onLoadingComplete: () => void;
}

const Loader = ({ onLoadingComplete }: LoaderProps) => {
  const counterRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // GSAP animations timeline
    const tl = gsap.timeline();

    // Fade out counter after 3.5 seconds
    tl.to(counterRef.current, {
      duration: 0.25,
      delay: 3,
      opacity: 0,
      scale: 0.9,
      ease: "power2.inOut",
    });

    // Animate bars to height 0 with stagger
    tl.to(
      ".loading-bar",
      {
        duration: 1.5,
        height: 0,
        stagger: {
          amount: 0.5,
        },
        ease: "power4.inOut",
        onComplete: () => {
          onLoadingComplete();
        },
      },
      "-=0.25"
    );

    return () => {
      tl.kill(); // Cleanup timeline on unmount
    };
  }, [onLoadingComplete]);

  return (
    <div>
      <Counter ref={counterRef} />
      <LoadingBars />
    </div>
  );
};

export default Loader;
