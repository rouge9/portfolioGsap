import { forwardRef, useState, useRef } from "react";
import { useGSAP } from "@gsap/react";

const Counter = forwardRef<HTMLHeadingElement>((_, ref) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const startLoader = () => {
        let currentCount = 0;

        const updateCounter = () => {
          if (currentCount === 100) {
            return;
          }

          currentCount += Math.floor(Math.random() * 10) + 1;
          if (currentCount > 100) {
            currentCount = 100;
          }

          setCount(currentCount);

          const delay = Math.floor(Math.random() * 200) + 50;
          setTimeout(updateCounter, delay);
        };

        updateCounter();
      };

      startLoader();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <h1
        ref={ref}
        className="fixed inset-0 flex items-center justify-center z-12 text-foreground px-2 py-1 text-[20vw] sm:text-[15vw] md:text-[12vw] font-bold select-none"
        aria-live="polite"
        aria-label={`Loading progress: ${count} percent`}
      >
        {count}
      </h1>
    </div>
  );
});

Counter.displayName = "Counter";

export default Counter;
