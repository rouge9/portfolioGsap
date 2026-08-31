import { projects } from "@/constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MoveUpRightIcon } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useMediaQuery } from "react-responsive";

const Works = () => {
  const previewRef = useRef<HTMLDivElement>(null);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const moveX = useRef<(value: number) => void>(() => {});
  const moveY = useRef<(value: number) => void>(() => {});
  const isMobile = useMediaQuery({ query: "(max-width: 640px)" });

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      ease: "power3.out",
    });
    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      ease: "power3.out",
    });

    gsap.from("#project", {
      y: 60,
      opacity: 0,
      delay: 0.2,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: "#project",
        start: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  const handleMouseEnter = (index: number) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(index);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out",
      },
    );

    gsap.to(previewRef.current, {
      opacity: 100,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index: number) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (window.innerWidth < 768) return;
    mouse.current.x = e.clientX + 24;
    mouse.current.y = e.clientY + 24;
    moveX.current(mouse.current.x);
    moveY.current(mouse.current.y);
  };

  return (
    <>
      {!isMobile ? (
        <section id="work" className="h-screen py-24 3xl:space-y-12">
          <h1
            id="project"
            className="text-xl md:text-4xl lg:text-7xl  3xl:text-8xl px-12 font-semibold text-foreground"
          >
            Works
          </h1>
          <div
            className="flex flex-col justify-center"
            onMouseMove={handleMouseMove}
          >
            {projects.map((project, index) => (
              <div
                key={project.id}
                id="project"
                className="flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => handleMouseLeave(index)}
              >
                <div
                  ref={(el) => {
                    overlayRefs.current[index] = el;
                  }}
                  className="absolute inset-0 hidden md:block duration-200 bg-foreground -z-10 clip-path"
                />
                <a
                  href={project?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-primary">
                    <h2 className="text-lg md:text-xl lg:text-2xl 3xl:text-3xl leading-none">
                      {project.name}
                    </h2>
                    <MoveUpRightIcon className="md:size-6 size-5" />
                  </div>
                </a>

                <div className="w-full h-0.5 bg-black/80" />
                <a
                  href={project?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex px-10 text-xs leading-loose uppercase transtion-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
                    {project.frameworks.map((framework) => (
                      <p
                        key={framework.id}
                        className="text-black text-lg transition-colors duration-500 md:group-hover:text-muted-foreground"
                      >
                        {framework.name}
                      </p>
                    ))}
                  </div>
                </a>
                <div className="flex items-center justify-center px-10 md:hidden h-[400px]">
                  <img
                    src={project.image}
                    alt={`${project.name}-bg-image`}
                    className="object-cover w-full h-full rounded-md brightness-50"
                  />
                  <img
                    src={project.image}
                    alt={`${project.name}-image`}
                    className="bg-center px-14 rounded-xl"
                  />
                </div>
              </div>
            ))}
            {createPortal(
              <div
                ref={previewRef}
                className="fixed -top-2/6 left-0 z-50 overflow-hidden rounded-2xl pointer-events-none md:w-[280px] md:h-[160px] lg:w-[400px] lg:h-[225px] xl:w-[500px] xl:h-[280px] 2xl:w-[600px] 2xl:h-[338px] 3xl:w-[720px] 3xl:h-[405px] hidden md:block opacity-100"
              >
                {currentIndex !== null && (
                  <img
                    src={projects[currentIndex].image}
                    alt="preview"
                    className="object-cover w-full h-full"
                  />
                )}
              </div>,
              document.getElementById("preview-root") as HTMLElement,
            )}
          </div>
        </section>
      ) : (
        <section id="work" className="h-full w-full overflow-x-hidden">
          <h1 className="text-xl md:text-4xl lg:text-7xl  3xl:text-8xl px-12 font-semibold text-foreground">
            Works
          </h1>
          <div className="flex flex-col justify-center">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => handleMouseLeave(index)}
              >
                <a
                  href={project?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex justify-between px-10 text-foreground transition-all duration-500 md:group-hover:px-12 md:group-hover:text-primary">
                    <h2 className="text-lg md:text-xl lg:text-2xl 3xl:text-3xl leading-none">
                      {project.name}
                    </h2>
                    <MoveUpRightIcon className="md:size-6 size-5" />
                  </div>
                </a>

                <div className="w-full h-0.5 bg-foreground/80" />
                <a
                  href={project?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex px-10 text-xs leading-loose uppercase transtion-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
                    {project.frameworks.map((framework) => (
                      <p
                        key={framework.id}
                        className="text-black text-lg transition-colors duration-500 md:group-hover:text-muted-foreground"
                      >
                        {framework.name}
                      </p>
                    ))}
                  </div>
                </a>
                <div className="flex items-center justify-center  md:hidden">
                  <img
                    src={project.image}
                    alt={`${project.name}-bg-image`}
                    className="object-cover w-full h-full rounded-md brightness-50"
                  />
                  <img
                    src={project.image}
                    alt={`${project.name}-image`}
                    className="bg-center px-14 rounded-xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default Works;
