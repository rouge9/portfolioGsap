import type React from "react";
interface ResponsiveCalendarBackgroundProps {
  children: React.ReactNode;
  intensity?: "light" | "medium" | "strong";
}

export default function ResponsiveCalendarBackground({
  children,
  intensity = "light",
}: ResponsiveCalendarBackgroundProps) {
  const opacityClass = {
    light: "opacity-10",
    medium: "opacity-20",
    strong: "opacity-30",
  }[intensity];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200">
      {/* Calendar background - responsive sizing */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${opacityClass} pointer-events-none`}
      >
        <div className="relative scale-50 sm:scale-75 lg:scale-100">
          {/* Calendar component here - same as above */}
          <div className="relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-24 h-3 bg-black rounded-full shadow-lg z-10"></div>
            <div className="absolute top-16 -left-2 w-20 h-4 bg-black rounded-r-lg shadow-lg z-10"></div>
            <div className="bg-white w-96 h-[520px] shadow-2xl shadow-stone-400/50">
              {/* Rest of calendar content */}
              <div className="pt-12 px-8 pb-6">
                <div className="flex items-center justify-between mb-8">
                  <h1 className="text-7xl font-black text-black tracking-tight">
                    Jan
                  </h1>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-black">2022</span>
                    <div className="w-8 h-1 bg-amber-600"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Your content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
