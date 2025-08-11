import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ServiceSummary = () => {
  useGSAP(() => {
    gsap.to("#title-service-1", {
      xPercent: 20,
      scrollTrigger: {
        trigger: "#title-service-1",
        scrub: true,
        // markers: true,
        start: "center bottom",
      },
    });
    gsap.to("#title-service-2", {
      xPercent: -20,
      scrollTrigger: {
        trigger: "#title-service-2",
        scrub: true,
        // markers: true,
      },
    });
    gsap.to("#title-service-3", {
      xPercent: 30,
      scrollTrigger: {
        trigger: "#title-service-3",
        scrub: true,
        // markers: true,
      },
    });
    gsap.to("#title-service-4", {
      xPercent: -20,
      scrollTrigger: {
        trigger: "#title-service-4",
        scrub: true,
      },
    });
  });
  return (
    <section
      id="services"
      className="mt-4 md:mt-20 overflow-hidden font-light leading-snug text-center mb-28 contact-text-responsive"
    >
      <div id="title-service-1">
        <p>Architucture</p>
      </div>
      <div
        id="title-service-2"
        className="flex items-center justify-center gap-3 translate-x-16"
      >
        <p className="font-normal">Development</p>
        <div className="w-10 h-1 md:w-32 bg-primary" />
        <p>Deployment</p>
      </div>
      <div
        id="title-service-3"
        className="flex items-center justify-center gap-3 -translate-x-52"
      >
        <p>APIs</p>
        <div className="w-10 h-1 md:w-32 bg-primary" />
        <p className="italic">Frontends</p>
        <div className="w-10 h-1 md:w-32 bg-primary" />
        <p>Scalability</p>
      </div>
      <div id="title-service-4" className="">
        <p>Databases</p>
      </div>
    </section>
  );
};

export default ServiceSummary;
