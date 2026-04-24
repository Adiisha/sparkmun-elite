import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, Users, Wifi, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

const EVENTS_DROPDOWN = [
  {
    icon: MapPin,
    label: "Offline Events",
    sub: "Workshops & Leadership Events",
    href: "/events#offline",
  },
  {
    icon: Wifi,
    label: "Online Events",
    sub: "MUNs, DISCOMs & Global Debates",
    href: "/events#online",
  },
];

export default function Header() {
  const router = useRouterState();
  const pathname = router.location.pathname;
  const [eventsOpen, setEventsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const eventsRef = useRef<HTMLDivElement>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(path));

  // Scroll-hide + hover-to-reveal behavior
  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY;
      if (currentY < 80) {
        setIsNavVisible(true);
      } else if (currentY > lastScrollY.current) {
        setIsNavVisible(false);
      } else {
        setIsNavVisible(true);
      }
      lastScrollY.current = currentY;
    }

    function handleMouseMove(e: MouseEvent) {
      if (e.clientY < 80) {
        setIsNavVisible(true);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (eventsRef.current && !eventsRef.current.contains(e.target as Node)) {
        setEventsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname triggers route-change reset intentionally
  useEffect(() => {
    setMobileOpen(false);
    setEventsOpen(false);
  }, [pathname]);

  function openEvents() {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setEventsOpen(true);
  }

  function closeEventsDelayed() {
    hoverTimeout.current = setTimeout(() => setEventsOpen(false), 200);
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
      style={{
        transform: isNavVisible ? "translateY(0)" : "translateY(-110%)",
        opacity: isNavVisible ? 1 : 0,
        transition: "transform 0.3s ease, opacity 0.3s ease",
      }}
    >
      {/* Desktop Floating Pill Nav */}
      <nav
        className="pill-nav hidden md:flex items-center gap-1 px-3 py-2 rounded-pill"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-1.5 mr-3 font-bricolage font-bold text-foreground text-base tracking-tight"
          data-ocid="nav.link"
        >
          <span className="w-6 h-6 rounded-lg bg-foreground flex items-center justify-center">
            <Zap size={13} strokeWidth={2} className="text-background" />
          </span>
          Spark
        </Link>

        <Link
          to="/"
          className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-colors ${
            pathname === "/"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          data-ocid="nav.link"
        >
          Home
        </Link>

        <Link
          to="/about"
          className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-colors ${
            isActive("/about")
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          data-ocid="nav.link"
        >
          About
        </Link>

        {/* Events with dropdown */}
        <div
          ref={eventsRef}
          className="relative"
          onMouseEnter={openEvents}
          onMouseLeave={closeEventsDelayed}
        >
          <button
            type="button"
            onClick={() => setEventsOpen((v) => !v)}
            className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-colors flex items-center gap-1 ${
              isActive("/events")
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
            aria-haspopup="true"
            aria-expanded={eventsOpen}
            data-ocid="nav.events.button"
          >
            Events
            <motion.span
              animate={{ rotate: eventsOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <title>chevron</title>
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </motion.span>
          </button>

          <AnimatePresence>
            {eventsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 glass-card rounded-2xl p-3 z-50"
                onMouseEnter={openEvents}
                onMouseLeave={closeEventsDelayed}
                data-ocid="nav.events.dropdown"
              >
                {EVENTS_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-secondary transition-colors group"
                    data-ocid="nav.events.link"
                  >
                    <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent/20 transition-colors">
                      <item.icon
                        size={15}
                        strokeWidth={1.5}
                        className="text-accent"
                      />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {item.sub}
                      </span>
                    </span>
                  </Link>
                ))}

                <div className="border-t border-border mt-2 pt-2">
                  <Link
                    to="/join"
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-xl bg-foreground text-background text-sm font-semibold justify-center hover:opacity-90 transition-opacity"
                    data-ocid="nav.join_cta.button"
                  >
                    <Users size={14} strokeWidth={1.5} />
                    Join Us
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Join CTA */}
        <Link
          to="/join"
          className="ml-1 px-4 py-1.5 rounded-pill bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-opacity"
          data-ocid="nav.join.button"
        >
          Join Us
        </Link>

        {/* Social icon links */}
        <div className="flex items-center gap-1 ml-1 border-l border-border pl-2">
          <a
            href="https://www.linkedin.com/company/project%E2%80%8E%E2%80%8E-spark/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-ocid="nav.social.linkedin"
            className="w-8 h-8 flex items-center justify-center rounded-pill text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <FaLinkedinIn size={14} />
          </a>
          <a
            href="https://www.instagram.com/spark.offl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            data-ocid="nav.social.instagram"
            className="w-8 h-8 flex items-center justify-center rounded-pill text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <FaInstagram size={14} />
          </a>
        </div>
      </nav>

      {/* Mobile Hamburger Pill */}
      <div className="md:hidden flex items-center justify-between w-full max-w-sm pill-nav rounded-pill px-4 py-2">
        <Link
          to="/"
          className="flex items-center gap-1.5 font-bricolage font-bold text-foreground text-sm"
        >
          <span className="w-5 h-5 rounded-md bg-foreground flex items-center justify-center">
            <Zap size={11} strokeWidth={2} className="text-background" />
          </span>
          Spark
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-8 h-8 flex items-center justify-center rounded-pill hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
            data-ocid="nav.mobile.toggle"
          >
            {mobileOpen ? (
              <X size={16} strokeWidth={1.5} />
            ) : (
              <Menu size={16} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-1 glass-card rounded-2xl p-4 flex flex-col gap-1 z-50"
            data-ocid="nav.mobile.menu"
          >
            <Link
              to="/"
              className="px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors"
              data-ocid="nav.mobile.link"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors"
              data-ocid="nav.mobile.link"
            >
              About
            </Link>
            <a
              href="/events#offline"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors"
              data-ocid="nav.mobile.link"
            >
              <MapPin size={14} strokeWidth={1.5} className="text-accent" />
              Offline Events
            </a>
            <a
              href="/events#online"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors"
              data-ocid="nav.mobile.link"
            >
              <Wifi size={14} strokeWidth={1.5} className="text-accent" />
              Online Events
            </a>
            <Link
              to="/join"
              className="mt-1 px-3 py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold text-center hover:opacity-90 transition-opacity"
              data-ocid="nav.mobile.join.button"
            >
              Join Us
            </Link>
            <div className="flex items-center gap-2 px-3 pt-2 mt-1 border-t border-border">
              <a
                href="https://www.linkedin.com/company/project%E2%80%8E%E2%80%8E-spark/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-ocid="nav.mobile.social.linkedin"
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <FaLinkedinIn size={14} />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/spark.offl/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-ocid="nav.mobile.social.instagram"
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <FaInstagram size={14} />
                Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
