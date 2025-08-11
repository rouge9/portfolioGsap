import type React from "react";
const LoadingBars = () => {
  return (
    <div className="fixed inset-0 z-10 flex w-screen h-screen">
      {Array.from({ length: 10 }, (_, index) => (
        <div
          key={index}
          className="loading-bar w-full h-full  md:w-[6vw] md:h-[100vh] lg:w-[10vw] lg:h-[105vh] bg-primary"
          style={{ "--bar-index": index } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default LoadingBars;
