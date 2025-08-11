import ExperianceCards from "../ui/ExperainceCards";
import { useMediaQuery } from "react-responsive";
import { experianceData } from "@/constants";
import { Badge } from "../ui/badge";
import { useRef } from "react";

const Experiance = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery({
    query: "(max-width: 640px)",
  });
  return (
    <section id="experience" className="pt-24 3xl:pt-0">
      {!isMobile ? (
        <>
          <h1 className="text-8xl px-12 font-semibold text-foreground">
            Experiance
          </h1>
          <div className="p-24 space-y-16">
            <ExperianceCards sectionRef={sectionRef} />
          </div>
        </>
      ) : (
        <div>
          <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-4xl font-bold text-foreground mb-2">
                Experience
              </h2>
              <p className="text-muted-foreground text-sm">
                My professional journey and key milestones
              </p>
            </div>

            <div className="space-y-8">
              {experianceData.map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="top-4 left-4">
                      <Badge
                        variant="outline"
                        className="bg-background/90 backdrop-blur-sm text-foreground border-border"
                      >
                        {item.field}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                        <div>
                          <div className="text-sm text-muted-foreground font-mono mb-1">
                            {String(index + 1).padStart(2, "0")} /{" "}
                            {String(experianceData.length).padStart(2, "0")}
                          </div>
                          <h3
                            className={`text-xl sm:text-2xl md:text-3xl font-bold ${item.textColor} leading-tight`}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <Badge className="border-border text-foreground bg-transparent px-4 py-2 rounded-full">
                        {item.year}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experiance;
