import SparkFooter from "@/components/ui/spark-footer";
import { ArrowRight, Mail, Phone, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import BackToTop from "../components/BackToTop";
import InteractiveBackground from "../components/InteractiveBackground";
import { InteractiveTravelCard } from "../components/ui/3d-card";
import { BreakableCard } from "../components/ui/kinetic-shatter-box-section";
import { GlowCard } from "../components/ui/spotlight-card";

// ── Count-Up Hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1.5) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime = 0;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

function ImpactStatCounter({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  const match = value.match(/^([₹]?)(\d[\d,]*)([+%]?)$/);
  const isNumeric = !!match;
  const numericTarget = isNumeric
    ? Number.parseInt(match[2].replace(/,/g, ""), 10)
    : 0;
  const prefix = isNumeric ? match[1] : "";
  const suffix = isNumeric ? match[3] : "";

  const { count, ref } = useCountUp(numericTarget, 1.5);

  const displayValue = isNumeric
    ? `${prefix}${count.toLocaleString()}${suffix}`
    : value;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-card-hover transition-shadow"
      data-ocid={`about.impact.item.${index + 1}`}
    >
      <div className="font-bricolage font-extrabold text-4xl text-foreground tracking-tight mb-1">
        {displayValue}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  );
}

const VALUES = [
  {
    title: "Vision",
    description:
      "By 2030, a student from a school with no expression platform will speak publicly with the same confidence as a student from an elite private school. This is because Spark-powered clubs exist in 100 under-resourced institutions.",
    glowColor: "blue" as const,
  },
  {
    title: "Mission",
    description:
      "Spark's mission is to eliminate fear-based silence among students from under-resourced schools so they speak publicly as confidently as peers from elite institutions. We achieve this through free, feedback-first events and Club-in-a-Box (digital toolkit plus ₹4,000 seed grant). Our operating cost is under ₹400 per first-time speaker.",
    glowColor: "purple" as const,
  },
  {
    title: "Real Impact",
    description:
      "Beyond events, we raise funds for social causes, partner with institutions, and build a generation of confident leaders.",
    glowColor: "green" as const,
  },
  {
    title: "Community",
    description:
      "Spark is more than a platform: it is a movement of driven minds united by purpose, curiosity, and a passion for impact.",
    glowColor: "orange" as const,
  },
];

const IMPACT_STATS = [
  { value: "300+", label: "Global Delegates" },
  { value: "15+", label: "Events Hosted" },
  { value: "15+", label: "Countries Represented" },
  { value: "5+", label: "Institutional Events We've Held" },
  { value: "100+", label: "Offline Participants" },
  { value: "₹25,000+", label: "Raised for Social Causes" },
];

const FOUNDING_TEAM = [
  {
    id: "1",
    title: "Hashwin Madhav G S",
    subtitle: "Co-founder and CEO",
    imageUrl:
      "/assets/vels_global_haswin_photo-019d6e87-dfc6-704f-9140-70922ec1ccfe.jpeg",
    href: "https://www.linkedin.com/in/hashwings/",
    socialType: "linkedin" as const,
    actionText: "Co-founder and CEO at Spark.",
    bio: "Co founder and CEO at Spark. An experienced debater with strong leadership skills, he drives Spark's vision and manages local outreach initiatives in Chennai, building meaningful connections and communities.",
    imageObjectPosition: "center 0%",
  },
  {
    id: "2",
    title: "Adithya K",
    subtitle: "Co-founder and Tech Lead",
    imageUrl:
      "https://lh3.googleusercontent.com/d/12ofMG7DDt7digXYOOvm1A5nLMtdGWJBH",
    href: "https://www.linkedin.com/in/adithya---k/",
    socialType: "linkedin" as const,
    actionText: "Co-Founder & Tech Lead of Spark",
    bio: "Co founder and Tech Lead at Spark. He leads the technical backbone of the organization, building systems, automations, and scalable solutions that power Spark's operations and growth.",
    imageObjectPosition: "center center",
    imageObjectFit: "contain" as const,
  },
  {
    id: "3",
    title: "T S Vedha Narayanan",
    subtitle: "Co-founder, Head of Internal Affairs",
    imageUrl:
      "https://lh3.googleusercontent.com/d/1oifFO0tZnS72zLMSLOgBWE79TnY1nui1",
    href: "https://www.linkedin.com/in/t-s-vedhanarayanan/",
    socialType: "linkedin" as const,
    actionText: "Co-founder, Head of Internal Affairs",
    bio: "Co founder and Head of Internal Affairs at Spark. He manages the team and oversees internal operations, ensuring smooth coordination and well structured documentation across the organization.",
  },
  {
    id: "4",
    title: "Jigisha Madhan",
    subtitle: "Creative Strategist",
    imageUrl:
      "https://lh3.googleusercontent.com/d/1Yy3_TSGLfcIZCTd-YhuYbBtgKz66RIma",
    href: "https://www.linkedin.com/in/jigisha-madhan/",
    socialType: "linkedin" as const,
    actionText: "Creative Strategist at Spark.",
    bio: "Creative Strategist at Spark. An experienced debater and member of VME's editorial team, she combines creativity with communication and is an active Rotary Interact Club member.",
  },
  {
    id: "5",
    title: "Sudharshan",
    subtitle: "Editor",
    imageUrl:
      "https://lh3.googleusercontent.com/d/1-2hZPyI5URrjtWFFDHZi5IPvnXaOkuCg",
    href: "https://www.instagram.com/zenmotion_deep/",
    socialType: "instagram" as const,
    actionText: "Editor at Spark.",
    bio: "Editor at Spark. A results driven creator whose work has reached close to 100K views, known for impactful editing and visual storytelling.",
  },
  {
    id: "6",
    title: "Dheena Dhayalan",
    subtitle: "Madurai Lead",
    imageUrl:
      "https://lh3.googleusercontent.com/d/1hZ5ol39N4KZMc_4wGPUfPl1T9J4j3qXF",
    href: "https://www.linkedin.com/in/dheena-dhayalan-b694b2395/",
    socialType: "linkedin" as const,
    actionText: "Madurai Lead at Spark.",
    bio: "Madurai Lead at Spark. Focused on growth and execution, he builds leverage, stacks skills, and delivers results while consistently pushing towards a bigger vision.",
    imageObjectPosition: "center 5%",
    imageObjectFit: "contain" as const,
  },
];

const PARTNERS = [
  "Dr Nalli Kuppuswami Vivekananda Vidyalaya Junior College",
  "Vels Global School",
  "Sairam Institutions",
  "Sairam Engineering College",
  "Sairam Vidyalaya",
];

const WHATS_NEXT = [
  {
    title: "Ideathons & Hackathons",
    desc: "Innovation challenges for student problem-solvers",
  },
  {
    title: "Large-Scale Global Events",
    desc: "Multi-country conferences with hundreds of delegates",
  },
  {
    title: "Full Event Management Ecosystem",
    desc: "End-to-end tools for student-led event organizers",
  },
  {
    title: "Cross-Domain Collaboration",
    desc: "Platforms connecting students across disciplines and borders",
  },
];

// ---------------------------------------------------------------------------
// Cursor-interactive team section
// ---------------------------------------------------------------------------
function TeamSection() {
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: ReactMouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotPos({ x, y });
  }, []);

  return (
    <section
      className="mb-20 border border-border rounded-3xl p-8 md:p-10 relative overflow-hidden transition-all duration-300"
      data-ocid="about.team.section"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isHovered
          ? `radial-gradient(circle at ${spotPos.x}% ${spotPos.y}%, rgba(96,165,250,0.08) 0%, transparent 55%), var(--color-card, #0f172a)`
          : undefined,
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-4"
      >
        Founding Team
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-foreground/80 text-center mb-12 max-w-xl mx-auto"
      >
        The people who built Spark from nothing.
      </motion.p>
      <div
        style={{ perspective: "1200px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
      >
        {FOUNDING_TEAM.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            data-ocid={`about.team.item.${i + 1}`}
            className="flex justify-center"
          >
            <InteractiveTravelCard
              title={member.title}
              subtitle={member.subtitle}
              imageUrl={member.imageUrl}
              href={member.href}
              actionText={member.actionText}
              bio={member.bio}
              socialType={member.socialType}
              onActionClick={() => {}}
              imageObjectPosition={member.imageObjectPosition}
              imageScale={
                "imageScale" in member
                  ? (member.imageScale as number)
                  : undefined
              }
              imageObjectFit={member.imageObjectFit}
              className="w-full max-w-[300px] h-[420px]"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// About page component
// ---------------------------------------------------------------------------
export default function About() {
  return (
    <div className="relative min-h-screen bg-background" data-ocid="about.page">
      <InteractiveBackground />
      <BackToTop />

      <main className="relative z-10 pt-28 pb-24 px-4 md:px-8 w-full">
        <div className="w-full">
          {/* Hero */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-6">
              <Zap size={11} strokeWidth={2} />
              Est. 2024 · Student-Led · Global
            </div>
            <h1 className="font-bricolage font-extrabold text-5xl lg:text-6xl tracking-tighter text-foreground mb-6 text-balance">
              About Spark
            </h1>
            <p className="text-muted-foreground text-xl leading-relaxed mx-auto">
              Spark is a student-led communication and event platform focused on
              making elite communication accessible to every student. We believe
              ideas don&apos;t fail because they are weak, they fail because
              people are afraid to express them.
            </p>
          </motion.section>

          {/* Mission statement */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-foreground rounded-3xl px-10 py-12 mb-20 text-center"
          >
            <p className="font-bricolage font-bold text-2xl lg:text-3xl tracking-tight text-background leading-snug max-w-2xl mx-auto">
              &ldquo;Our goal is to build a self-sustaining network of 100
              Spark-powered clubs in under-resourced schools by 2030, enabling
              1,000 first-time speakers.&rdquo;
            </p>
            <p className="text-background text-sm mt-4 font-semibold">
              Spark Founding Team
            </p>
            <p className="text-slate-800 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              We focus on permanent clubs because one-time events change
              nothing. 70% of clubs continue independently after our first-year
              backing.
            </p>
          </motion.section>

          {/* Values */}
          <section
            className="mb-20 border border-border rounded-3xl p-8 md:p-10"
            data-ocid="about.values.section"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-4"
            >
              Our Values
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-muted-foreground text-center mb-10 max-w-xl mx-auto"
            >
              The principles that shape every event, every delegate, and every
              conversation Spark enables. Grab and shake them.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {VALUES.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.45 }}
                  data-ocid={`about.values.item.${i + 1}`}
                >
                  <GlowCard
                    customSize
                    glowColor={value.glowColor}
                    className="w-full p-1"
                    height="16rem"
                    disableCursor
                  >
                    <BreakableCard
                      title={value.title}
                      description={value.description}
                      variant="dark"
                    />
                  </GlowCard>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Impact Stats */}
          <section
            className="mb-20 border border-border rounded-3xl p-8 md:p-10"
            data-ocid="about.impact.section"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-10"
            >
              Our Impact in Numbers
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {IMPACT_STATS.map((stat, i) => (
                <ImpactStatCounter
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  index={i}
                />
              ))}
            </div>
          </section>

          {/* What's Next */}
          <section className="mb-20" data-ocid="about.vision.section">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-10"
            >
              What&apos;s Next
            </motion.h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {WHATS_NEXT.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="bg-card border border-border rounded-2xl p-5 flex items-start gap-4 hover:shadow-card-hover transition-shadow"
                  data-ocid={`about.vision.item.${i + 1}`}
                >
                  <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <h4 className="font-bricolage font-bold text-foreground text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Team — 3D Interactive Cards */}
          <TeamSection />

          {/* Institutional Events We've Held */}
          <section
            className="mb-20 border border-border rounded-3xl p-8 md:p-10"
            data-ocid="about.partners.section"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-8"
            >
              Institutional Events We&apos;ve Held
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {PARTNERS.map((partner, i) => (
                <span
                  key={partner}
                  className="bg-secondary border border-border rounded-full px-4 py-1.5 text-sm font-medium text-foreground hover:shadow-card transition-shadow"
                  data-ocid={`about.partners.item.${i + 1}`}
                >
                  {partner}
                </span>
              ))}
            </motion.div>
          </section>

          {/* Contact */}
          <section
            className="border border-border rounded-3xl p-8 md:p-10"
            data-ocid="about.contact.section"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="font-bricolage font-bold text-3xl tracking-tighter text-foreground text-center mb-8"
            >
              Contact Us
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-8 max-w-lg mx-auto"
            >
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "spark.team.mun@gmail.com",
                    href: "mailto:spark.team.mun@gmail.com",
                  },
                  {
                    icon: Mail,
                    label: "spark.official.spark@gmail.com",
                    href: "mailto:spark.official.spark@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "+91 9884995206",
                    href: "tel:+919884995206",
                  },
                  {
                    icon: Phone,
                    label: "+91 8778976349",
                    href: "tel:+918778976349",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    data-ocid="about.contact.link"
                  >
                    <span className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon
                        size={15}
                        strokeWidth={1.5}
                        className="text-accent"
                      />
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <SparkFooter />
    </div>
  );
}
