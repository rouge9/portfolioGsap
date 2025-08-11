import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

interface UseGSAPRotatingTextOptions {
  texts: string[];
  duration?: number;
  interval?: number;
  stagger?: number;
  splitBy?: "chars" | "words" | "lines";
  animationType?: "slideUp" | "fadeScale" | "rotateIn" | "glitch";
  loop?: boolean;
  autoPlay?: boolean;
}

export const useGSAPRotatingText = ({
  texts,
  duration = 0.8,
  interval = 3000,
  stagger = 0.05,
  splitBy = "chars",
  animationType = "slideUp",
  loop = true,
  autoPlay = true,
}: UseGSAPRotatingTextOptions) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentIndex = useRef(0);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const ctx = useRef<gsap.Context | null>(null);

  // Split text into elements
  const splitText = useCallback(
    (text: string, container: HTMLElement) => {
      container.innerHTML = "";

      if (splitBy === "chars") {
        const chars = text.split("");
        chars.forEach((char, i) => {
          const span = document.createElement("span");
          span.textContent = char === " " ? "\u00A0" : char;
          span.style.display = "inline-block";
          span.style.willChange = "transform, opacity";
          span.setAttribute("data-char", i.toString());
          container.appendChild(span);
        });
      } else if (splitBy === "words") {
        const words = text.split(" ");
        words.forEach((word, i) => {
          const span = document.createElement("span");
          span.textContent = word;
          span.style.display = "inline-block";
          span.style.willChange = "transform, opacity";
          span.setAttribute("data-word", i.toString());
          container.appendChild(span);

          if (i < words.length - 1) {
            const space = document.createElement("span");
            space.innerHTML = "&nbsp;";
            space.style.display = "inline-block";
            container.appendChild(space);
          }
        });
      } else {
        // lines
        const lines = text.split("\n");
        lines.forEach((line, i) => {
          const div = document.createElement("div");
          div.textContent = line;
          div.style.willChange = "transform, opacity";
          div.setAttribute("data-line", i.toString());
          container.appendChild(div);
        });
      }
    },
    [splitBy]
  );

  // Animation variants
  const getAnimationProps = useCallback((type: string) => {
    switch (type) {
      case "slideUp":
        return {
          from: { y: 100, opacity: 0 },
          to: { y: 0, opacity: 1 },
          exit: { y: -100, opacity: 0 },
        };
      case "fadeScale":
        return {
          from: { scale: 0.8, opacity: 0 },
          to: { scale: 1, opacity: 1 },
          exit: { scale: 1.2, opacity: 0 },
        };
      case "rotateIn":
        return {
          from: { rotationY: 90, opacity: 0 },
          to: { rotationY: 0, opacity: 1 },
          exit: { rotationY: -90, opacity: 0 },
        };
      case "glitch":
        return {
          from: {
            x: () => gsap.utils.random(-20, 20),
            y: () => gsap.utils.random(-10, 10),
            opacity: 0,
          },
          to: { x: 0, y: 0, opacity: 1 },
          exit: {
            x: () => gsap.utils.random(-20, 20),
            y: () => gsap.utils.random(-10, 10),
            opacity: 0,
          },
        };
      default:
        return {
          from: { y: 50, opacity: 0 },
          to: { y: 0, opacity: 1 },
          exit: { y: -50, opacity: 0 },
        };
    }
  }, []);

  // Animate text in
  const animateIn = useCallback(
    (elements: HTMLElement[]) => {
      const props = getAnimationProps(animationType);

      gsap.set(elements, props.from);

      return gsap.to(elements, {
        ...props.to,
        duration,
        stagger: stagger,
        ease: "back.out(1.7)",
      });
    },
    [animationType, duration, stagger, getAnimationProps]
  );

  // Animate text out
  const animateOut = useCallback(
    (elements: HTMLElement[]) => {
      const props = getAnimationProps(animationType);

      return gsap.to(elements, {
        ...props.exit,
        duration: duration * 0.6,
        stagger: stagger * 0.5,
        ease: "back.in(1.7)",
      });
    },
    [animationType, duration, stagger, getAnimationProps]
  );

  // Main animation function
  const animateToText = useCallback(
    (index: number) => {
      if (!containerRef.current || !texts[index]) return;

      const container = containerRef.current;
      const currentElements = Array.from(container.children) as HTMLElement[];

      // Create timeline
      const tl = gsap.timeline();

      // If there are existing elements, animate them out first
      if (currentElements.length > 0) {
        tl.add(animateOut(currentElements));
        tl.call(() => {
          splitText(texts[index], container);
          const newElements = Array.from(container.children) as HTMLElement[];
          animateIn(newElements);
        });
      } else {
        // First time, just animate in
        splitText(texts[index], container);
        const newElements = Array.from(container.children) as HTMLElement[];
        tl.add(animateIn(newElements));
      }

      timelineRef.current = tl;
      return tl;
    },
    [texts, splitText, animateIn, animateOut]
  );

  // Next text function
  const next = useCallback(() => {
    const nextIndex =
      currentIndex.current === texts.length - 1
        ? loop
          ? 0
          : currentIndex.current
        : currentIndex.current + 1;

    if (nextIndex !== currentIndex.current) {
      currentIndex.current = nextIndex;
      animateToText(nextIndex);
    }
  }, [texts.length, loop, animateToText]);

  // Previous text function
  const previous = useCallback(() => {
    const prevIndex =
      currentIndex.current === 0
        ? loop
          ? texts.length - 1
          : currentIndex.current
        : currentIndex.current - 1;

    if (prevIndex !== currentIndex.current) {
      currentIndex.current = prevIndex;
      animateToText(prevIndex);
    }
  }, [texts.length, loop, animateToText]);

  // Jump to specific index
  const jumpTo = useCallback(
    (index: number) => {
      const validIndex = Math.max(0, Math.min(index, texts.length - 1));
      if (validIndex !== currentIndex.current) {
        currentIndex.current = validIndex;
        animateToText(validIndex);
      }
    },
    [texts.length, animateToText]
  );

  // Initialize and setup auto-rotation
  useEffect(() => {
    if (!containerRef.current) return;

    // Create GSAP context for cleanup
    ctx.current = gsap.context(() => {
      // Initialize with first text
      animateToText(0);

      // Setup auto-rotation
      if (autoPlay && texts.length > 1) {
        intervalRef.current = setInterval(next, interval);
      }
    }, containerRef.current);

    return () => {
      // Cleanup
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      if (ctx.current) {
        ctx.current.revert();
      }
    };
  }, [texts, interval, autoPlay, animateToText, next]);

  return {
    containerRef,
    next,
    previous,
    jumpTo,
    currentIndex: currentIndex.current,
  };
};
