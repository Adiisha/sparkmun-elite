import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const HERO_EVENTS = [
  {
    id: 3,
    title: "SPRMUN 1.0",
    date: "August 15, 2025",
    type: "Online",
    status: "past",
    description:
      "Spark's first global MUN conference, held on Independence Day 2025. 1 committee, global participation — marking our transition to international simulations.",
  },
  {
    id: 4,
    title: "Global DISCOM & MUN Series",
    date: "2025",
    type: "Online",
    status: "past",
    description:
      "300+ delegates from 16 countries including India, Pakistan, Brazil, South Korea, Ukraine, UK, and more. Truly global student network built via MyMUN.",
  },
  {
    id: 5,
    title: "SPRMUN 2.0",
    date: "October 1, 2025",
    type: "Online",
    status: "past",
    description:
      "Spark's largest online conference — 2 committees (UNSC & DISEC), international delegates, high-intensity diplomatic simulation.",
  },
  {
    id: 6,
    title: "Leo Leadership Conclave",
    date: "February 20, 2026",
    type: "Offline",
    status: "past",
    description:
      "100+ students. ₹25,000+ raised for child cancer treatment. Partners: Sairam Institute of Technology and Sairam Engineering College.",
  },
  {
    id: 7,
    title: "Vels Global School Event",
    date: "December 23, 2024",
    type: "Offline",
    status: "past",
    description:
      "40+ students at Vels Global School. Pre-event training workshops focused on confidence building and public speaking. Created pipeline for future MUN participants.",
  },
  {
    id: 9,
    title: "Next SparkMUN",
    date: "Coming Soon",
    type: "Online",
    status: "upcoming",
    description:
      "Our next flagship event is in the works. Register your interest and be the first to know when registration opens.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = HERO_EVENTS.length;

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % total);
    }, 4000);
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

  const ev = HERO_EVENTS[current];

  const variants = {
    enter: (dir: number) => ({ x: dir * 60, opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir * -60, opacity: 0, scale: 0.97 }),
  };

  return (
    <div
      className="relative select-none backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-ocid="hero.carousel.panel"
    >
      {/* Main card */}
      <button
        type="button"
        className="relative overflow-hidden rounded-3xl cursor-pointer w-full text-left"
        onClick={() => navigate({ to: "/events" })}
        aria-label={`View event: ${ev.title}`}
        data-ocid="hero.carousel.card"
        style={{ minHeight: 220 }}
      >
        {/* Upcoming glow ring */}
        {ev.status === "upcoming" && (
          <span
            className="absolute inset-0 rounded-3xl pointer-events-none z-10"
            style={{
              boxShadow:
                "0 0 0 2px oklch(0.623 0.214 259 / 0.5), 0 0 32px oklch(0.623 0.214 259 / 0.18)",
              animation: "pulseGlow 2.4s ease-in-out infinite",
            }}
          />
        )}

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={ev.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 hover:shadow-card-hover transition-shadow"
            style={{ minHeight: 220 }}
          >
            {/* Badge row */}
            <div className="flex items-center gap-2 mb-4">
              {ev.status === "upcoming" ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-accent/10 border border-accent/30 text-accent text-xs font-bold tracking-wide">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent"
                    style={{ animation: "pulse 1.8s ease-in-out infinite" }}
                  />
                  Upcoming
                </span>
              ) : ev.type === "Online" ? (
                <span className="inline-flex items-center px-2.5 py-1 rounded-pill bg-blue-100 text-blue-700 text-xs font-semibold dark:bg-blue-950 dark:text-blue-300">
                  Online
                </span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-1 rounded-pill bg-emerald-100 text-emerald-700 text-xs font-semibold dark:bg-emerald-950 dark:text-emerald-300">
                  Offline
                </span>
              )}
              <span className="text-xs text-muted-foreground font-medium">
                {ev.date}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-bricolage font-extrabold text-xl text-foreground mb-2 leading-tight">
              {ev.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
              {ev.description}
            </p>

            {/* View CTA */}
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-accent">
              View Event Details
              <ChevronRight size={13} strokeWidth={2} />
            </div>
          </motion.div>
        </AnimatePresence>
      </button>

      {/* Prev / Next arrows */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card border border-border shadow-card flex items-center justify-center hover:bg-secondary transition-colors z-20"
        aria-label="Previous event"
        data-ocid="hero.carousel.pagination_prev"
      >
        <ChevronLeft size={15} strokeWidth={2} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card border border-border shadow-card flex items-center justify-center hover:bg-secondary transition-colors z-20"
        aria-label="Next event"
        data-ocid="hero.carousel.pagination_next"
      >
        <ChevronRight size={15} strokeWidth={2} />
      </button>

      {/* Dot indicators */}
      <div
        className="flex items-center justify-center gap-1.5 mt-4"
        data-ocid="hero.carousel.panel"
      >
        {HERO_EVENTS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to event ${i + 1}`}
            className="transition-all focus:outline-none"
            data-ocid="hero.carousel.toggle"
            style={{
              width: i === current ? 20 : 7,
              height: 7,
              borderRadius: 999,
              background:
                i === current ? "oklch(var(--accent))" : "oklch(var(--border))",
              transition: "width 0.3s ease, background 0.3s ease",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
