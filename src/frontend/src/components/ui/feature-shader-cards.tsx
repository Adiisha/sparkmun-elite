"use client";

import { Warp } from "@paper-design/shaders-react";
import {
  BookOpen,
  Globe2,
  MessageSquare,
  Mic,
  Trophy,
  Users,
} from "lucide-react";
import type React from "react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const sparkFeatures: Feature[] = [
  {
    title: "Public Speaking",
    description:
      "Students learn to speak with confidence and authority, finding their voice on any stage, in front of any audience.",
    icon: <Mic className="w-12 h-12 text-white" />,
  },
  {
    title: "Debate & Argumentation",
    description:
      "Structured debates sharpen critical thinking and rhetoric, training students to build compelling arguments and think on their feet.",
    icon: <MessageSquare className="w-12 h-12 text-white" />,
  },
  {
    title: "Model UN (MUN)",
    description:
      "Simulating global diplomacy and international relations, students represent nations, draft resolutions, and negotiate on world-stage issues.",
    icon: <Globe2 className="w-12 h-12 text-white" />,
  },
  {
    title: "Leadership Development",
    description:
      "Building the next generation of student leaders through hands-on experience, mentorship, and real-world challenges.",
    icon: <Trophy className="w-12 h-12 text-white" />,
  },
  {
    title: "Communication Workshops",
    description:
      "Hands-on training for real-world communication skills, from body language and tone to persuasive writing and storytelling.",
    icon: <BookOpen className="w-12 h-12 text-white" />,
  },
  {
    title: "Global Community",
    description:
      "Connecting student voices across 15+ countries, fostering cross-cultural understanding and lifelong global friendships.",
    icon: <Users className="w-12 h-12 text-white" />,
  },
];

function getShaderConfig(index: number) {
  const configs = [
    {
      proportion: 0.3,
      softness: 0.8,
      distortion: 0.15,
      swirl: 0.6,
      swirlIterations: 8,
      shape: "checks" as const,
      shapeScale: 0.08,
      colors: [
        "hsl(280, 100%, 30%)",
        "hsl(320, 100%, 60%)",
        "hsl(340, 90%, 40%)",
        "hsl(300, 100%, 70%)",
      ],
    },
    {
      proportion: 0.4,
      softness: 1.2,
      distortion: 0.2,
      swirl: 0.9,
      swirlIterations: 12,
      shape: "stripes" as const,
      shapeScale: 0.12,
      colors: [
        "hsl(200, 100%, 25%)",
        "hsl(180, 100%, 65%)",
        "hsl(160, 90%, 35%)",
        "hsl(190, 100%, 75%)",
      ],
    },
    {
      proportion: 0.35,
      softness: 0.9,
      distortion: 0.18,
      swirl: 0.7,
      swirlIterations: 10,
      shape: "checks" as const,
      shapeScale: 0.1,
      colors: [
        "hsl(120, 100%, 25%)",
        "hsl(140, 100%, 60%)",
        "hsl(100, 90%, 30%)",
        "hsl(130, 100%, 70%)",
      ],
    },
    {
      proportion: 0.45,
      softness: 1.1,
      distortion: 0.22,
      swirl: 0.8,
      swirlIterations: 15,
      shape: "edge" as const,
      shapeScale: 0.09,
      colors: [
        "hsl(30, 100%, 35%)",
        "hsl(50, 100%, 65%)",
        "hsl(40, 90%, 40%)",
        "hsl(45, 100%, 75%)",
      ],
    },
    {
      proportion: 0.38,
      softness: 0.95,
      distortion: 0.16,
      swirl: 0.85,
      swirlIterations: 11,
      shape: "checks" as const,
      shapeScale: 0.11,
      colors: [
        "hsl(250, 100%, 30%)",
        "hsl(270, 100%, 65%)",
        "hsl(260, 90%, 35%)",
        "hsl(265, 100%, 70%)",
      ],
    },
    {
      proportion: 0.42,
      softness: 1.0,
      distortion: 0.19,
      swirl: 0.75,
      swirlIterations: 9,
      shape: "stripes" as const,
      shapeScale: 0.13,
      colors: [
        "hsl(330, 100%, 30%)",
        "hsl(350, 100%, 60%)",
        "hsl(340, 90%, 35%)",
        "hsl(345, 100%, 75%)",
      ],
    },
  ];
  return configs[index % configs.length];
}

export default function FeaturesCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 xl:gap-12">
      {sparkFeatures.map((feature, index) => {
        const shaderConfig = getShaderConfig(index);
        return (
          <div
            key={feature.title}
            className="relative min-h-[26rem]"
            data-ocid={`home.features.shader_card.${index + 1}`}
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <Warp
                style={{ height: "100%", width: "100%" }}
                proportion={shaderConfig.proportion}
                softness={shaderConfig.softness}
                distortion={shaderConfig.distortion}
                swirl={shaderConfig.swirl}
                swirlIterations={shaderConfig.swirlIterations}
                shape={shaderConfig.shape}
                shapeScale={shaderConfig.shapeScale}
                scale={1}
                rotation={0}
                speed={0.8}
                colors={shaderConfig.colors}
              />
            </div>
            <div className="relative z-10 p-10 rounded-3xl h-full flex flex-col bg-black/80 border border-white/20 dark:border-white/10">
              <div className="mb-7 filter drop-shadow-lg">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-5 text-white leading-snug">
                {feature.title}
              </h3>
              <p className="leading-relaxed flex-grow font-medium text-gray-100 text-[0.95rem]">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
