import { slugs } from "@/constants";
import { IconCloud } from "../ui/icon-cloud";
import { useMediaQuery } from "react-responsive";

const Skills = () => {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  );
  const isMobile = useMediaQuery({
    query: "(max-width: 640px)",
  });
  return (
    <div
      id="skills"
      className="flex items-center h-full p-4 sm:p-12 border-2 border-black m-4 sm:m-24 rounded-2xl sm:flex-row flex-col"
    >
      <div className="w-full sm:w-1/2 space-y-0 sm:space-y-4">
        <h1 className="text-4xl sm:text-6xl xl:text-8xl font-semibold text-foreground">
          Skills
        </h1>
        <p className="text-lg font-semibold text-foreground">
          I&apos;ve worked with a wide range of technologies, both frontend and
          backend, and I&apos;m always eager to learn new things.
        </p>
      </div>
      <div className="w-full sm:w-1/2">
        <div className="relative flex size-full w-full h-full items-center justify-center overflow-hidden scale-90 md:scale-110">
          <IconCloud images={images} isMobile={isMobile} />
        </div>
      </div>
    </div>
  );
};

export default Skills;
