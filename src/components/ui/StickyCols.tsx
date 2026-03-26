import React from "react";
import { useGSAP } from "@gsap/react";
import { StickyColAnimation } from "@/animations/StickyColAnimation";
import { experianceData } from "@/constants";
import { Badge } from "./badge";

export const StickyCols: React.FC = () => {
  useGSAP(() => {
    StickyColAnimation();
  });

  return (
    <section className="p-24 relative w-full h-screen overflow-hidden">
      <div className="sticky-col-wrappers relative w-full h-full">
        <div className="col col-1 absolute w-1/2 h-full will-change-transform">
          <div className="col-content relative w-full h-full p-2">
            <div className="col-content-wrapper p-14 flex flex-col justify-between items-start relative w-full h-full bg-foreground rounded-2xl overflow-hidden">
              <StickyTextCol item={experianceData[0]} index={0} total={3} />
            </div>
          </div>
        </div>
        <div className="col col-2 absolute w-1/2 h-full will-change-transform translate-x-full">
          <div className="col-img col-img-1 w-full h-full p-2 absolute top-0 left-0">
            <a
              href={experianceData[0]?.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="col-img-wrapper relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  className="w-full h-full object-fill"
                  src={experianceData[0].image}
                  alt="art"
                />
              </div>
            </a>
          </div>
          <div
            className="col-img col-img-2 w-full h-full p-2 absolute top-0 left-0"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            }}
          >
            <a
              href={experianceData[1]?.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="col-img-wrapper relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  className="w-full h-full object-fill"
                  src={experianceData[1].image}
                  alt="art"
                />
              </div>
            </a>
          </div>
        </div>
        <div className="col col-3 absolute w-1/2 h-full will-change-transform translate-full p-2">
          <div className="col-content-wrapper p-14 flex flex-col justify-between relative w-full h-full bg-foreground rounded-2xl overflow-hidden">
            <StickyTextCol item={experianceData[1]} index={1} total={3} />
          </div>
          <div className="col-content-wrapper-2 absolute top-0 left-0 w-full h-full p-14 flex flex-col justify-between">
            <StickyTextCol item={experianceData[2]} index={2} total={3} />
          </div>
        </div>
        <div className="col col-4 absolute w-1/2 h-full will-change-transform translate-full">
          <div className="col-img relative w-full h-full p-2">
            <a
              href={experianceData[2]?.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="col-img-wrapper relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  className="w-full h-full object-fill"
                  src={experianceData[2].image}
                  alt="art"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

interface StickyTextColProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: any;
  index: number;
  total: number;
}

const StickyTextCol: React.FC<StickyTextColProps> = ({
  item,
  index,
  total,
}) => {
  console.log(item);
  return (
    <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between max-w-xl px-12 py-28">
      <div></div>
      <div className="">
        <div className="col-badge-wrapper flex items-center gap-3">
          <div className="col-badge-circle w-3 h-3 bg-primary rounded-full"></div>
          <Badge
            variant="outline"
            className={`border-gray-600 ${item?.textColor} col-badge bg-transparent px-4 py-2 text-sm font-medium rounded-full`}
          >
            <p>{item?.field}</p>
          </Badge>
        </div>

        <div className={`${item?.textColorMuted} text-2xl font-mono mt-4`}>
          <p>
            {" "}
            {index + 1} -- {total}{" "}
          </p>
        </div>
        <h1 className={`${item?.textColor} text-6xl font-bold mt-4`}>
          {item.title}
        </h1>
        <p className={`${item?.textColorMuted} text-xl mt-4`}>
          {item.description}
        </p>
      </div>

      <div className="col-badge-wrapper mt-8 flex gap-4 items-center">
        <Badge
          variant="outline"
          className={`${item?.textColor} col-badge border-gray-600 bg-transparent px-4 py-2 rounded-full`}
        >
          <p>{item?.year} </p>
        </Badge>
      </div>
    </div>
  );
};

export default StickyCols;
