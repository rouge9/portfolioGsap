import { slugs } from "@/constants";
import { IconCloud } from "../ui/icon-cloud";

const Skills = () => {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  );
  return (
    <div
      id="skills"
      className="flex items-center h-full p-12 border-2 border-black m-24 rounded-2xl "
    >
      <div className="w-1/2 space-y-4">
        <h1 className="text-8xl font-semibold text-foreground">Skills</h1>
        <p className="text-lg font-semibold text-foreground">
          I&apos;ve worked with a wide range of technologies, both frontend and
          backend, and I&apos;m always eager to learn new things.
        </p>
      </div>
      <div className="w-1/2">
        <div className="relative flex size-full w-full h-full items-center justify-center overflow-hidden md:scale-110">
          <IconCloud images={images} />
        </div>
      </div>
    </div>
  );
};

export default Skills;
