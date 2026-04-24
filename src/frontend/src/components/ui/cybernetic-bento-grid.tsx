"use client";

import {
  CalendarDays,
  Globe2,
  Lightbulb,
  Mic2,
  Star,
  Users,
} from "lucide-react";
import { useEffect, useRef } from "react";

interface BentoItemProps {
  className?: string;
  children: React.ReactNode;
}

const BentoItem = ({ className = "", children }: BentoItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const item = itemRef.current;
    if (!item) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      item.style.setProperty("--mouse-x", `${x}px`);
      item.style.setProperty("--mouse-y", `${y}px`);
    };

    item.addEventListener("mousemove", handleMouseMove);
    return () => item.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={itemRef} className={`bento-item ${className}`}>
      {children}
    </div>
  );
};

const SPARK_BENTO_FEATURES = [
  {
    icon: <Mic2 className="w-8 h-8 text-indigo-400" />,
    title: "Public Speaking & Oratory",
    description:
      "Develop powerful communication skills through structured debates, speeches, and presentations on global issues.",
    className: "",
  },
  {
    icon: <Globe2 className="w-8 h-8 text-sky-400" />,
    title: "Model UN Simulations",
    description:
      "Immersive simulations of United Nations committees where students represent countries, draft resolutions, and negotiate on real-world challenges.",
    className: "col-span-2 row-span-2",
    large: true,
  },
  {
    icon: <Star className="w-8 h-8 text-amber-400" />,
    title: "Leadership Development",
    description:
      "Build executive presence, strategic thinking, and team management skills through mentorship and real responsibility.",
    className: "",
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-yellow-400" />,
    title: "Debate & Critical Thinking",
    description:
      "Sharpen analytical reasoning and argumentation through competitive debate formats and Socratic dialogue.",
    className: "",
  },
  {
    icon: <Users className="w-8 h-8 text-emerald-400" />,
    title: "Global Community",
    description:
      "Connect with driven students across schools worldwide, building a network of future leaders, diplomats, and changemakers.",
    className: "col-span-2",
  },
  {
    icon: <CalendarDays className="w-8 h-8 text-violet-400" />,
    title: "Event Organization",
    description:
      "Plan and execute high-stakes conferences, from venue logistics to delegate management at scale.",
    className: "",
  },
];

export function CyberneticBentoGrid() {
  return (
    <div className="bento-grid">
      {SPARK_BENTO_FEATURES.map((feature) => (
        <BentoItem key={feature.title} className={feature.className}>
          <div className="flex flex-col gap-3 h-full">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              {feature.icon}
            </div>
            <h3
              className={`font-bricolage font-bold text-white leading-snug ${
                feature.large ? "text-2xl" : "text-lg"
              }`}
            >
              {feature.title}
            </h3>
            <p
              className={`text-white/55 leading-relaxed ${
                feature.large ? "text-base" : "text-sm"
              }`}
            >
              {feature.description}
            </p>
          </div>
        </BentoItem>
      ))}
    </div>
  );
}
