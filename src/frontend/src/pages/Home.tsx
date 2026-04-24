import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Lightbulb,
  Mic2,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import BackToTop from "../components/BackToTop";
import EventDetailModal, {
  type EventModalData,
} from "../components/EventDetailModal";
import MagneticButton from "../components/MagneticButton";
import { Boxes } from "../components/ui/background-boxes";
import { FeatureCard } from "../components/ui/grid-feature-cards";
import WebGLRevolutionBackground from "../components/ui/revolution-hero";
import SparkFooter from "../components/ui/spark-footer";
import { StaggerTestimonials } from "../components/ui/stagger-testimonials";
import { WavePath } from "../components/ui/wave-path";

// ── animated container used in the What We Do grid ──────────────────────────
function AnimatedContainer({
  className,
  delay = 0.1,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <>{children}</>;
  return (
    <motion.div
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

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
      // Ease-out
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

// ── Impact stat with countup ──────────────────────────────────────────────────
function ImpactStatCounter({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  // Parse numeric portion and suffix (e.g. "300+" → 300, "+"; "₹25,000+" → 25000, "₹...+")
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
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="text-center"
      data-ocid={`home.impact.item.${index + 1}`}
    >
      <div className="font-bricolage font-extrabold text-3xl text-foreground tracking-tight">
        {displayValue}
      </div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
}

// ── Spark "What We Do" feature data ─────────────────────────────────────────
const WHAT_WE_DO_FEATURES = [
  {
    icon: Mic2 as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Public Speaking & Oratory",
    description:
      "Develop powerful communication skills through structured debates, speeches, and presentations on global issues.",
  },
  {
    icon: Globe2 as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Model UN Simulations",
    description:
      "Immersive simulations of United Nations committees where students represent countries, draft resolutions, and negotiate on real-world challenges.",
  },
  {
    icon: Star as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Leadership Development",
    description:
      "Build executive presence, strategic thinking, and team management skills through mentorship and real responsibility.",
  },
  {
    icon: Lightbulb as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Debate & Critical Thinking",
    description:
      "Sharpen analytical reasoning and argumentation through competitive debate formats and Socratic dialogue.",
  },
  {
    icon: Users as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Global Community",
    description:
      "Connect with driven students across schools worldwide, building a network of future leaders, diplomats, and changemakers.",
  },
  {
    icon: CalendarDays as React.ComponentType<React.SVGProps<SVGSVGElement>>,
    title: "Event Organization",
    description:
      "Plan and execute high-stakes conferences, from venue logistics to delegate management at scale.",
  },
];

const HERO_SLIDES = [
  {
    id: 1,
    title: "Leo Leadership Conclave",
    date: "February 20, 2026",
    tagline: "Flagship leadership event with 100+ students and ₹25,000+ raised",
    background:
      "https://drive.google.com/file/d/1yGd73nqVUQVrSZcbmTUhnS2UnNvzM12R/preview",
    type: "Offline",
    modal: {
      title: "Leo Leadership Conclave",
      date: "February 20, 2026",
      status: "Archived",
      photos: [
        "https://drive.google.com/file/d/1yGd73nqVUQVrSZcbmTUhnS2UnNvzM12R/preview",
        "https://drive.google.com/file/d/1qUnY6kyQZ495svh95Y4dPFFfKcSjy2ry/preview",
        "https://drive.google.com/file/d/1caj1aDRDxsm-rZWReanLK4yeMGr3f6mM/preview",
        "https://drive.google.com/file/d/1ccsxMMozOAz5zaaBBbws0QgHjc4IX2QE/preview",
      ],
      description:
        "Spark's flagship offline leadership event focused on leadership, communication, and social impact. Conducted in partnership with Sairam Institute of Technology and Sairam Engineering College, where Spark served as Executive Partner.",
      stats: [
        { value: "100+", label: "Students Attended" },
        { value: "\u20B925,000+", label: "Raised for Cancer" },
        { value: "Multi", label: "Institutions" },
      ],
      bullets: [
        {
          label: "Format",
          items: [
            "Leadership sessions",
            "Interactive discussions",
            "Real-world engagement",
          ],
        },
        {
          label: "Impact",
          items: [
            "First major offline success",
            "Combined communication with social responsibility",
            "Strengthened institutional partnerships",
          ],
        },
      ],
    },
  },
  {
    id: 5,
    title: "Vels Global School Event",
    date: "December 23, 2024",
    tagline:
      "Offline event for 40+ students preparing for structured MUN participation",
    background:
      "https://drive.google.com/file/d/1JicPjMkZ_Ie7GhFZHaRbpMKHASDncqvA/preview",
    type: "Offline",
    modal: {
      title: "Vels Global School Event",
      date: "December 23, 2024",
      status: "Archived",
      photos: [
        "https://drive.google.com/file/d/1JicPjMkZ_Ie7GhFZHaRbpMKHASDncqvA/preview",
        "https://drive.google.com/file/d/1o3aK4HEGNMkAFjJGH41Qiat2jyC_Y3Wl/preview",
        "https://drive.google.com/file/d/1YMfpxEMI4e9xPuyzBd1y0VUDhcudUrp1/preview",
      ],
      description:
        "Spark conducted an offline event at Vels Global School, focusing on preparing students for structured communication platforms like MUNs. Multiple training workshops were conducted beforehand to build confidence.",
      stats: [
        { value: "40+", label: "Students" },
        { value: "Multiple", label: "Workshops" },
        { value: "Offline", label: "Format" },
      ],
      bullets: [
        {
          label: "Focus",
          items: ["Confidence building", "Public speaking", "MUN preparation"],
        },
        {
          label: "Impact",
          items: [
            "Helped students overcome stage fear",
            "Built foundational communication skills",
            "Created pipeline for future MUN participants",
          ],
        },
      ],
    },
  },
  {
    id: 4,
    title: "Global DISCOM Series",
    date: "2025",
    tagline: "300+ delegates from 15+ countries across multiple continents",
    background:
      "https://drive.google.com/file/d/1Y2Nk8r6pUopdajURN2QAPIAWfdmSjla0/preview",
    type: "Online",
    modal: {
      title: "Global DISCOM & MUN Series",
      date: "2025",
      status: "Archived",
      photos: [
        "https://drive.google.com/file/d/1Y2Nk8r6pUopdajURN2QAPIAWfdmSjla0/preview",
        "https://drive.google.com/file/d/18shY3BljDMltvtlElpCIXi0xvrzeaTzQ/preview",
        "https://drive.google.com/file/d/1aJyqrX1mtMpYCl1ocwnzr4srsm5CWRQ2/preview",
        "https://drive.google.com/file/d/1DL9QCiyWAL57GXvHbcsZoKfyeqUw8n5b/preview",
      ],
      description:
        "After SPRMUN 1.0, Spark scaled globally by hosting multiple DISCOMs and MUNs through platforms like MyMUN, expanding participation across continents. Delegates joined from 16+ countries.",
      stats: [
        { value: "300+", label: "Delegates" },
        { value: "16+", label: "Countries" },
        { value: "Multi", label: "Events" },
      ],
      bullets: [
        {
          label: "Global Participation",
          items: [
            "India",
            "Pakistan",
            "Brazil",
            "South Korea",
            "Mongolia",
            "Azerbaijan",
            "Philippines",
            "Ukraine",
            "Russia",
            "UAE",
            "Afghanistan",
            "Bangladesh",
            "Egypt",
            "Sri Lanka",
            "Turkey",
            "United Kingdom",
          ],
        },
        {
          label: "Impact",
          items: [
            "Built a truly global student network",
            "Increased diversity of discussions",
            "Strengthened international presence",
          ],
        },
      ],
    },
  },
  {
    id: 2,
    title: "SPRMUN 2.0",
    date: "October 1, 2025",
    tagline:
      "Largest online MUN with UNSC + DISEC committees, international delegates",
    background:
      "https://drive.google.com/file/d/1VtsBxxZmje-koOrIUIXS_DP8x5xouCHx/preview",
    type: "Online",
    modal: {
      title: "SPRMUN 2.0",
      date: "October 1, 2025",
      status: "Archived",
      photos: [
        "https://drive.google.com/file/d/1VtsBxxZmje-koOrIUIXS_DP8x5xouCHx/preview",
        "https://drive.google.com/file/d/11iyb5fDedSUg1Nvp_pANr-fljWuojnhJ/preview",
      ],
      description:
        "Two committees, UNSC and DISEC, ran in parallel with international delegates across high-intensity diplomatic simulations.",
      stats: [
        { value: "2", label: "Committees" },
        { value: "300+", label: "Delegates" },
        { value: "15+", label: "Countries" },
      ],
      bullets: [
        {
          label: "Committees",
          items: [
            "UNSC: United Nations Security Council",
            "DISEC: Disarmament and International Security Committee",
          ],
        },
        {
          label: "Impact",
          items: [
            "Significant growth in event scale",
            "Improved operational capability",
            "Positioned Spark as a serious MUN organizer",
          ],
        },
      ],
    },
  },
];

const IMPACT_STATS = [
  { value: "300+", label: "Global Delegates" },
  { value: "15+", label: "Events Hosted" },
  { value: "15+", label: "Countries" },
  { value: "5+", label: "Institutional Events We've Held" },
  { value: "100+", label: "Offline Participants" },
  { value: "₹25000+", label: "Raised for Causes" },
];

function HeroSection({
  onLearnMore,
}: { onLearnMore: (modal: EventModalData) => void }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % total);
    }, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, total]);

  function goTo(index: number) {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  }

  function prev() {
    setDirection(-1);
    setCurrent((c) => (c - 1 + total) % total);
  }

  function next() {
    setDirection(1);
    setCurrent((c) => (c + 1) % total);
  }

  const slide = HERO_SLIDES[current];

  const bgVariants = {
    enter: (dir: number) => ({ opacity: 0, scale: dir > 0 ? 1.04 : 0.97 }),
    center: { opacity: 1, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, scale: dir > 0 ? 0.97 : 1.04 }),
  };

  const textVariants = {
    enter: (dir: number) => ({ opacity: 0, y: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, y: 0 },
    exit: (dir: number) => ({ opacity: 0, y: dir > 0 ? -24 : 24 }),
  };

  return (
    <section
      className="relative w-full min-h-screen flex items-end pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-ocid="home.hero.section"
    >
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {slide.background.includes("drive.google.com/file/") ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  overflow: "hidden",
                }}
              >
                <iframe
                  src={slide.background}
                  title={slide.title}
                  allow="autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "100%",
                    height: "100%",
                    transform: "translate(-50%, -50%)",
                    border: "none",
                    pointerEvents: "none",
                  }}
                />
              </div>
            ) : (
              <img
                src={slide.background}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-4 md:px-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill border border-white/30 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-semibold uppercase tracking-widest mb-4">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: slide.type === "Offline" ? "#34d399" : "#60a5fa",
                }}
              />
              Spark Events · {slide.type}
            </div>
            <h1 className="font-bricolage font-extrabold text-4xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tighter mb-3 max-w-3xl">
              {slide.title}
            </h1>
            <div className="inline-flex items-center px-3 py-1 rounded-pill bg-white/15 backdrop-blur-sm text-white text-sm font-medium mb-4">
              {slide.date}
            </div>
            <p className="text-white/75 text-base md:text-lg max-w-xl leading-relaxed mb-8">
              {slide.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onLearnMore(slide.modal)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-white text-black text-sm font-bold hover:bg-white/90 transition-colors shadow-card"
                data-ocid="hero.learn_more.button"
              >
                Learn More
                <ArrowRight size={15} strokeWidth={2} />
              </button>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-pill border-2 border-white/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
                data-ocid="hero.all_events.link"
              >
                All Events
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
            aria-label="Previous slide"
            data-ocid="hero.carousel.pagination_prev"
          >
            <ChevronLeft size={18} strokeWidth={2} className="text-white" />
          </button>
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                data-ocid="hero.carousel.toggle"
                style={{
                  width: i === current ? 28 : 8,
                  height: 8,
                  borderRadius: 999,
                  background: i === current ? "#fff" : "rgba(255,255,255,0.35)",
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/25 transition-colors"
            aria-label="Next slide"
            data-ocid="hero.carousel.pagination_next"
          >
            <ChevronRight size={18} strokeWidth={2} className="text-white" />
          </button>
          <span className="text-white/50 text-xs font-mono ml-auto">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}

// ── Who Are We Section ────────────────────────────────────────────────────────
function WhoAreWeSection() {
  return (
    <section
      className="relative z-10 py-20 px-4 md:px-8 overflow-hidden"
      data-ocid="home.who-are-we.section"
    >
      <div className="max-w-5xl mx-auto">
        {/* Desktop layout — compact portrait ratio */}
        <div className="hidden md:flex relative items-stretch w-full min-h-[520px]">
          {/* Square image container — fixed width and tall */}
          <div className="w-[340px] flex-shrink-0 rounded-3xl overflow-hidden border border-white/10 self-stretch">
            <img
              src="https://lh3.googleusercontent.com/d/1caj1aDRDxsm-rZWReanLK4yeMGr3f6mM"
              alt="Spark team"
              className="w-full h-full object-cover"
              style={{ minHeight: "520px" }}
            />
          </div>

          {/* Overlapping info card — solid background, not glassmorphic */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-[#0F172A] rounded-3xl shadow-2xl p-8 ml-[-30px] z-10 flex-1 border border-white/10 flex flex-col justify-center"
          >
            <div className="mb-5">
              <h2 className="font-bricolage font-extrabold text-3xl tracking-tighter text-foreground mb-2">
                Who Are We
              </h2>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                SPARK: Student Communication &amp; Leadership Platform
              </p>
            </div>

            <p className="text-foreground/80 text-base leading-relaxed mb-8">
              Spark is a student led events organizing organization. We are not
              just a MUN club, not just a debate society, and not locked into
              any single format. We solve the complaints students actually voice
              by designing accessible, multi-dimensional, experiential platforms
              that prioritize growth over performance and inclusion over
              exclusion.
            </p>

            <a
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-foreground text-background text-sm font-bold hover:opacity-85 transition-opacity self-start"
              data-ocid="home.who-are-we.learn-more.link"
            >
              Learn More
              <ArrowRight size={14} strokeWidth={2} />
            </a>
          </motion.div>
        </div>

        {/* Mobile layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:hidden flex flex-col gap-6"
        >
          <div className="w-full aspect-square rounded-3xl overflow-hidden border border-white/10">
            <img
              src="https://lh3.googleusercontent.com/d/1caj1aDRDxsm-rZWReanLK4yeMGr3f6mM"
              alt="Spark team"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-[#0F172A] rounded-3xl p-6 border border-white/10">
            <h2 className="font-bricolage font-extrabold text-2xl tracking-tighter text-foreground mb-2">
              Who Are We
            </h2>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
              SPARK: Student Communication &amp; Leadership Platform
            </p>
            <p className="text-foreground/80 text-sm leading-relaxed mb-6">
              Spark is a student led events organizing organization. We are not
              just a MUN club, not just a debate society, and not locked into
              any single format. We solve the complaints students actually voice
              by designing accessible, multi-dimensional, experiential platforms
              that prioritize growth over performance and inclusion over
              exclusion.
            </p>
            <a
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill bg-foreground text-background text-sm font-bold hover:opacity-85 transition-opacity"
              data-ocid="home.who-are-we.learn-more.link.mobile"
            >
              Learn More
              <ArrowRight size={13} strokeWidth={2} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const [modalEvent, setModalEvent] = useState<EventModalData | null>(null);

  return (
    <div
      style={{ background: "#030308", minHeight: "100vh", overflowX: "hidden" }}
    >
      {/* Layer 1 — Deepest dark base */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#030308",
          zIndex: -3,
          pointerEvents: "none",
        }}
      />

      {/* Layer 2 — Subtle blue radial tint at top */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(30,80,200,0.18) 0%, transparent 65%)",
          zIndex: -2,
          pointerEvents: "none",
        }}
      />

      {/* Layer 3 — Revolution WebGL shader */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <WebGLRevolutionBackground />
      </div>

      <BackToTop />
      <EventDetailModal
        event={modalEvent}
        onClose={() => setModalEvent(null)}
      />

      {/* All page content sits at z:10, above the fixed WebGL canvas at z:0 */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <HeroSection onLearnMore={setModalEvent} />

        {/* Who Are We */}
        <WhoAreWeSection />

        {/* Impact Stats */}
        <section
          className="relative z-10 py-10 px-4 md:px-8 border-y border-border bg-card/60"
          data-ocid="home.impact.section"
        >
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-center mb-8">
              Our Impact
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {IMPACT_STATS.map((stat, i) => (
                <ImpactStatCounter
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* What We Do — Grid Feature Cards */}
        <section
          className="relative z-10 py-28 px-6 md:px-8"
          data-ocid="home.features.section"
        >
          <div className="max-w-7xl mx-auto space-y-8">
            <AnimatedContainer className="mx-auto max-w-3xl text-center">
              <h2 className="font-bricolage font-bold text-4xl tracking-tighter text-foreground mb-4">
                What We Do
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                From global MUNs to local leadership workshops, Spark creates
                high-intensity environments where students speak, debate, and
                lead.
              </p>
            </AnimatedContainer>

            <AnimatedContainer
              delay={0.4}
              className="grid grid-cols-1 divide-x divide-y divide-dashed border border-dashed border-border/60 sm:grid-cols-2 md:grid-cols-3"
            >
              {WHAT_WE_DO_FEATURES.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  feature={feature}
                  className="bg-card/40"
                />
              ))}
            </AnimatedContainer>
          </div>
        </section>

        {/* Wave Transition — between What We Do and Testimonials */}
        <section className="relative flex flex-col items-center justify-center py-24 overflow-hidden">
          <div className="w-[70vw] flex flex-col items-end mx-auto">
            <WavePath className="mb-10 text-white/40" />
            <div className="flex w-full flex-col items-end">
              <div className="flex justify-end gap-8">
                <p className="text-muted-foreground mt-2 text-sm">From Spark</p>
                <p className="text-foreground/80 w-3/4 text-2xl md:text-4xl">
                  Every session, every debate, every moment on stage, our
                  delegates carry these experiences with them long after the
                  gavel falls.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Our Community Says — Stagger Testimonials — full-width */}
        <section
          className="relative z-10 py-24"
          data-ocid="home.testimonials.section"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 px-4"
          >
            <h2 className="font-bricolage font-bold text-4xl tracking-tighter text-foreground mb-4">
              What Our Community Says
            </h2>
          </motion.div>
          <StaggerTestimonials />
        </section>

        {/* CTA */}
        <section
          className="relative z-10 py-20 px-4 md:px-8"
          data-ocid="home.cta.section"
        >
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden bg-slate-900 rounded-3xl px-10 py-14 text-center"
            >
              <Boxes />
              <div className="absolute inset-0 w-full h-full bg-slate-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
              <div className="relative z-30 pointer-events-none">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
                  <Zap size={22} strokeWidth={1.5} className="text-white" />
                </div>
                <h2 className="font-bricolage font-extrabold text-4xl tracking-tighter text-white mb-4">
                  Ready to find your voice?
                </h2>
                <p className="text-white/60 text-lg mb-10 max-w-sm mx-auto">
                  Join 300+ delegates already debating, leading, and creating
                  impact with Spark.
                </p>
                <div className="pointer-events-auto inline-block">
                  <MagneticButton>
                    <Link
                      to="/join"
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-pill bg-white text-slate-900 text-sm font-bold hover:bg-white/90 transition-colors shadow-card"
                      data-ocid="home.cta.primary_button"
                    >
                      Join the Movement
                      <ArrowRight size={15} strokeWidth={2} />
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <SparkFooter />
      </div>
    </div>
  );
}
