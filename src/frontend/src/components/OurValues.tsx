"use client";

import { motion } from "motion/react";
import { BreakableCard } from "./ui/kinetic-shatter-box-section";
import { GlowCard } from "./ui/spotlight-card";

const VALUES = [
  {
    title: "Empowerment",
    description:
      "We equip students with the skills, confidence, and platform to speak boldly and lead change in any room they enter.",
    glowColor: "blue" as const,
  },
  {
    title: "Global Impact",
    description:
      "From local schools to international stages, Spark amplifies student voices to drive meaningful change across borders.",
    glowColor: "purple" as const,
  },
  {
    title: "Innovation",
    description:
      "We challenge convention, embrace new formats, and constantly evolve how students engage with global issues and debate.",
    glowColor: "green" as const,
  },
  {
    title: "Community",
    description:
      "Spark is more than a platform — it is a movement of driven minds united by purpose, curiosity, and a passion for impact.",
    glowColor: "orange" as const,
  },
];

export default function OurValues() {
  return (
    <section
      className="relative z-10 py-24 px-6 md:px-8"
      data-ocid="home.values.section"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            What Drives Us
          </p>
          <h2 className="font-bricolage font-bold text-4xl tracking-tighter text-foreground mb-4">
            Our Values
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            The principles that shape every event, every delegate, and every
            conversation Spark enables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              data-ocid={`home.values.card.${i + 1}`}
            >
              <GlowCard
                customSize
                glowColor={value.glowColor}
                className="w-full p-1"
                height="16rem"
              >
                <BreakableCard
                  title={value.title}
                  description={value.description}
                />
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
