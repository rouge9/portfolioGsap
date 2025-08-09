import { useRef } from "react";
import ExperianceCards from "../ui/ExperainceCards";

const Experiance = () => {
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section id="experiance" className="change-color">
      <h1 className="text-8xl px-12 font-semibold text-foreground">
        Experiance
      </h1>
      <div className="p-24 space-y-16">
        <ExperianceCards sectionRef={sectionRef} />
      </div>
    </section>
  );
};

export default Experiance;
