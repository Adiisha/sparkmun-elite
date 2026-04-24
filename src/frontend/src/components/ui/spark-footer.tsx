"use client";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, Zap } from "lucide-react";
import { useEffect } from "react";
import { FaInstagram } from "react-icons/fa";

const RAW_METRICS = [
  "300+ global delegates",
  "15+ countries",
  "5+ institutional partners",
  "100+ offline participants",
  "15+ total events",
  "4+ years of impact",
  "Hybrid online & offline",
  "₹25,000+ raised for causes",
];

// Double for seamless loop
const METRICS = [...RAW_METRICS, ...RAW_METRICS];

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "About", to: "/about" },
  { label: "Join Us", to: "/join" },
];

function GlassPill({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "backdrop-blur-sm bg-background/40 border border-border rounded-full px-4 py-2 hover:bg-background/60 transition-all",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default function SparkFooter() {
  useEffect(() => {
    const id = "spark-footer-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = [
        "@keyframes spark-marquee {",
        "  from { transform: translateX(0); }",
        "  to   { transform: translateX(-50%); }",
        "}",
        ".spark-marquee-track {",
        "  animation: spark-marquee 30s linear infinite;",
        "}",
      ].join("\n");
      document.head.appendChild(tag);
    }
    return () => {
      const tag = document.getElementById(id);
      if (tag) tag.remove();
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer
      className="relative z-10 w-full overflow-hidden bg-background border-t border-border"
      style={{ minHeight: "40rem" }}
    >
      {/* Aurora glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full pointer-events-none z-0 animate-pulse"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, oklch(var(--primary) / 0.12) 0%, oklch(var(--accent) / 0.08) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Grid background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundSize: "60px 60px",
          backgroundImage:
            "linear-gradient(to right, oklch(var(--foreground) / 0.03) 1px, transparent 1px), linear-gradient(to bottom, oklch(var(--foreground) / 0.03) 1px, transparent 1px)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
        }}
      />

      {/* Metrics marquee */}
      <div
        className="relative z-10 w-full overflow-hidden border-b border-border/50 bg-background/60 backdrop-blur-sm py-3"
        style={{ transform: "rotate(-0.8deg) scaleX(1.05)" }}
      >
        <div
          className="spark-marquee-track flex w-max text-[11px] font-bold tracking-[0.25em] text-muted-foreground uppercase whitespace-nowrap"
          aria-hidden="true"
        >
          {METRICS.map((item, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static marquee, doubles for animation loop
            <span key={`${item}-${i}`} className="flex items-center gap-6 px-6">
              {item}
              <span className="text-primary/50">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Large SPARKMUN backdrop text */}
      <div
        className="absolute bottom-28 left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none font-extrabold tracking-tighter leading-none"
        style={{
          fontSize: "clamp(4rem, 15vw, 12rem)",
          color: "transparent",
          background:
            "linear-gradient(180deg, oklch(var(--foreground) / 0.1) 0%, transparent 70%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        SPARKMUN
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 pt-14 pb-10 gap-8 max-w-4xl mx-auto text-center">
        {/* Brand */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-foreground flex items-center justify-center shadow-lg">
            <Zap size={24} strokeWidth={1.5} className="text-background" />
          </div>
          <h2 className="font-bricolage font-extrabold text-4xl md:text-5xl text-foreground tracking-tighter">
            Spark
          </h2>
          <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
            Empowering students to speak, debate, lead & create impact
          </p>
        </div>

        {/* Social links */}
        <div className="flex gap-3 flex-wrap justify-center">
          <a
            href="https://www.linkedin.com/company/project%E2%80%8E%E2%80%8E-spark/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-ocid="footer.social.linkedin"
          >
            <GlassPill className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              <Linkedin size={16} strokeWidth={1.5} />
              <span className="text-sm font-medium">LinkedIn</span>
            </GlassPill>
          </a>
          <a
            href="https://www.instagram.com/spark.offl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            data-ocid="footer.social.instagram"
          >
            <GlassPill className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              <FaInstagram size={16} />
              <span className="text-sm font-medium">Instagram</span>
            </GlassPill>
          </a>
          <a
            href="mailto:spark.official.spark@gmail.com"
            aria-label="Email"
            data-ocid="footer.social.email"
          >
            <GlassPill className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              <Mail size={16} strokeWidth={1.5} />
              <span className="text-sm font-medium">
                spark.official.spark@gmail.com
              </span>
            </GlassPill>
          </a>
        </div>

        {/* Nav links */}
        <nav
          className="flex gap-2 flex-wrap justify-center"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} data-ocid="footer.nav.link">
              <GlassPill className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {link.label}
              </GlassPill>
            </Link>
          ))}
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 w-full border-t border-border/50 py-4 px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground order-2 md:order-1">
          &copy; {new Date().getFullYear()} Spark. All rights reserved.
        </p>

        <div className="order-2">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-ocid="footer.back_to_top"
            className="w-10 h-10 rounded-full backdrop-blur-sm bg-background/40 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-background/60 transition-all group"
          >
            <svg
              className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
