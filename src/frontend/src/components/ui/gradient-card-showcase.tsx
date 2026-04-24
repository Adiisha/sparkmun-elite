import type { ReactNode } from "react";

export interface SkewCardData {
  title: string;
  description: string;
  icon?: ReactNode;
  gradientFrom: string;
  gradientTo: string;
}

interface SkewCardsProps {
  cards: SkewCardData[];
}

export default function SkewCards({ cards }: SkewCardsProps) {
  return (
    <>
      <div className="flex justify-center items-center flex-wrap py-4">
        {cards.map(({ title, description, icon, gradientFrom, gradientTo }) => (
          <div
            key={title}
            className="group relative w-[300px] h-[380px] m-[30px_20px] transition-all duration-500"
          >
            {/* Skewed gradient panels */}
            <span
              className="absolute top-0 left-[50px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-90px)]"
              style={{
                background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
              }}
            />
            <span
              className="absolute top-0 left-[50px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-90px)]"
              style={{
                background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
              }}
            />

            {/* Animated blob accents */}
            <span className="pointer-events-none absolute inset-0 z-10">
              <span className="absolute top-0 left-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-300 animate-blob group-hover:top-[-40px] group-hover:left-[40px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100" />
              <span className="absolute bottom-0 right-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-500 animate-blob animation-delay-1000 group-hover:bottom-[-40px] group-hover:right-[40px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100" />
            </span>

            {/* Card content */}
            <div className="relative z-20 left-0 p-[20px_30px] bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] shadow-lg rounded-lg text-white transition-all duration-500 h-full flex flex-col justify-center group-hover:left-[-20px] group-hover:p-[40px_30px]">
              {icon && (
                <div className="text-3xl mb-4 [&>svg]:w-9 [&>svg]:h-9 [&>svg]:text-white">
                  {icon}
                </div>
              )}
              <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-white/80">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translateY(10px); }
          50% { transform: translate(-10px); }
        }
        .animate-blob { animation: blob 2s ease-in-out infinite; }
        .animation-delay-1000 { animation-delay: -1s; }
      `}</style>
    </>
  );
}

export { SkewCards, SkewCards as WhatWeDoCards };
