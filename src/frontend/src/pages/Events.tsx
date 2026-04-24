import SparkFooter from "@/components/ui/spark-footer";
import { ChevronLeft, ChevronRight, MapPin, Wifi, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import BackToTop from "../components/BackToTop";
import InteractiveBackground from "../components/InteractiveBackground";

// ---------------------------------------------------------------------------
// Count-Up Hook
// ---------------------------------------------------------------------------
function useCountUp(target: number, duration = 1.6) {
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
      setCount(Math.floor(progress * target));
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

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type Metric = {
  value: number;
  suffix: string;
  label: string;
  sub?: string;
};

type EventData = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  format: string;
  status: string;
  photos: string[];
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  metrics: Metric[];
};

// ---------------------------------------------------------------------------
// Event Data
// ---------------------------------------------------------------------------
const ONLINE_EVENTS: EventData[] = [
  {
    id: "sparkmun-1",
    title: "SPRMUN 1.0",
    subtitle: "First Global MUN: A Historic Milestone",
    date: "August 15, 2025",
    format: "Online",
    status: "Archived",
    photos: [
      "https://drive.google.com/file/d/1aJyqrX1mtMpYCl1ocwnzr4srsm5CWRQ2/preview",
      "https://drive.google.com/file/d/14a9pe37wqTu11MDxmg1S0jgwz332XEho/preview",
    ],
    shortDescription:
      "Spark's first Model UN conference, a landmark moment that brought together international delegates for formal committee debate and diplomacy on August 15, 2025.",
    fullDescription:
      "SPRMUN 1.0 was a defining chapter in Spark's journey. Held on India's Independence Day, it symbolized our own independence as an organization, now capable of running a full-scale international Model UN conference.\n\nDelegates from multiple countries joined formal committee sessions, debating real-world resolutions with procedural discipline. The event introduced Spark to the global MUN circuit and demonstrated that a student-led organization could deliver a conference of this caliber.\n\nEvery aspect, from opening ceremonies to resolution drafting, was handled entirely by the Spark team, setting a new standard for student-led MUN events in India.",
    highlights: [
      "First-ever MUN organized by Spark",
      "International delegates from multiple countries",
      "Formal committee sessions with diplomatic procedure",
      "Held on India's Independence Day (August 15)",
    ],
    metrics: [
      {
        value: 1,
        suffix: "st",
        label: "Global MUN",
        sub: "Spark's first international conference",
      },
      {
        value: 10,
        suffix: "+",
        label: "Countries",
        sub: "International participation",
      },
    ],
  },
  {
    id: "global-discom-mun-series",
    title: "Global DISCOM & MUN Series",
    subtitle: "300+ Delegates. 15+ Countries. One Platform.",
    date: "2025",
    format: "Online",
    status: "Archived",
    photos: [
      "https://drive.google.com/file/d/1Y2Nk8r6pUopdajURN2QAPIAWfdmSjla0/preview",
      "https://drive.google.com/file/d/18shY3BljDMltvtlElpCIXi0xvrzeaTzQ/preview",
      "https://drive.google.com/file/d/1aJyqrX1mtMpYCl1ocwnzr4srsm5CWRQ2/preview",
      "https://drive.google.com/file/d/1DL9QCiyWAL57GXvHbcsZoKfyeqUw8n5b/preview",
    ],
    shortDescription:
      "A series of global online events, DISCOMs and MUNs, that collectively brought together 300+ delegates from 15+ countries for cross-cultural dialogue and formal debate.",
    fullDescription:
      "The Global DISCOM & MUN Series marked Spark's evolution from a local platform to a truly international one. Across multiple events in 2025, we hosted delegates from over 15 countries, each bringing unique perspectives, cultural context, and debate styles.\n\nThe series blended DISCOM's open discussion energy with MUN's formal structure, creating a hybrid format that appealed to both casual participants and competitive delegates. Every event strengthened our international networks and reinforced Spark's identity as a global student platform.",
    highlights: [
      "300+ delegates across the series",
      "15+ countries represented",
      "Multiple collaborations with international organizations",
      "Hybrid DISCOM and MUN formats",
    ],
    metrics: [
      {
        value: 300,
        suffix: "+",
        label: "Global Delegates",
        sub: "Across the full series",
      },
      {
        value: 15,
        suffix: "+",
        label: "Countries",
        sub: "International reach",
      },
    ],
  },
  {
    id: "sparkmun-2",
    title: "SPRMUN 2.0",
    subtitle: "Largest Online Event: Multi-Committee MUN",
    date: "October 1, 2025",
    format: "Online",
    status: "Archived",
    photos: [
      "https://drive.google.com/file/d/1VtsBxxZmje-koOrIUIXS_DP8x5xouCHx/preview",
      "https://drive.google.com/file/d/11iyb5fDedSUg1Nvp_pANr-fljWuojnhJ/preview",
    ],
    shortDescription:
      "Spark's largest online event, a multi-committee MUN with UNSC and DISEC sessions, advanced procedural debate, and delegates from across the globe.",
    fullDescription:
      "SPRMUN 2.0 was the culmination of everything we had learned. Bigger, bolder, and more ambitious than anything we had done before, it featured two simultaneous committees: the UN Security Council (UNSC) and the Disarmament and International Security Committee (DISEC).\n\nDelegates tackled complex geopolitical resolutions, navigating bloc politics, amendments, and moderated caucuses with sophistication. The event attracted our most experienced participants and positioned Spark as a serious, credible MUN organizer on the international stage.\n\nRunning two committees in parallel required precise coordination and advanced logistics, and our team delivered.",
    highlights: [
      "Multi-committee format (UNSC + DISEC)",
      "Largest online event in Spark history",
      "Advanced procedural debate",
      "Positioned Spark as a serious international MUN organizer",
    ],
    metrics: [
      { value: 2, suffix: "", label: "Committees", sub: "UNSC + DISEC" },
      {
        value: 150,
        suffix: "+",
        label: "Delegates",
        sub: "Spark's largest online event",
      },
    ],
  },
];

const OFFLINE_EVENTS: EventData[] = [
  {
    id: "leo-leadership-conclave",
    title: "Leo Leadership Conclave",
    subtitle: "Flagship Offline Event: Leadership, Impact and Community",
    date: "February 20, 2026",
    format: "Offline",
    status: "Archived",
    photos: [
      "https://drive.google.com/file/d/1yGd73nqVUQVrSZcbmTUhnS2UnNvzM12R/preview",
      "https://drive.google.com/file/d/1qUnY6kyQZ495svh95Y4dPFFfKcSjy2ry/preview",
      "https://drive.google.com/file/d/1caj1aDRDxsm-rZWReanLK4yeMGr3f6mM/preview",
      "https://drive.google.com/file/d/1ccsxMMozOAz5zaaBBbws0QgHjc4IX2QE/preview",
    ],
    shortDescription:
      "Spark's landmark offline event, 100+ students from multiple institutions came together for leadership workshops, debates, and to raise Rs.25,000+ for child cancer.",
    fullDescription:
      "The Leo Leadership Conclave was Spark's proudest moment. Held on February 20, 2026, it brought together over 100 students from institutions across Chennai for a full-day event centered on leadership, communication, and social impact.\n\nParticipants engaged in structured workshops, debate rounds, and collaborative activities — all designed to build the skills that matter beyond academics. The event also featured a fundraising campaign for child cancer awareness and treatment, collectively raising over ₹25,000.\n\nThe Conclave was a testament to what student-led initiatives can achieve when vision meets execution. It strengthened Spark's ties with partner institutions and set a new benchmark for offline events in our community.",
    highlights: [
      "100+ students from multiple institutions",
      "₹25,000+ raised for child cancer awareness",
      "Full-day leadership and debate workshops",
      "Multi-institution collaboration",
    ],
    metrics: [
      {
        value: 100,
        suffix: "+",
        label: "Students",
        sub: "Multi-institution attendance",
      },
      {
        value: 25000,
        suffix: "+",
        label: "₹ Raised",
        sub: "For child cancer awareness",
      },
    ],
  },
  {
    id: "vels-global-school",
    title: "Vels Global School Event",
    subtitle: "40+ Students. Workshops. Confidence Building.",
    date: "December 23, 2024",
    format: "Offline",
    status: "Archived",
    photos: [
      "https://drive.google.com/file/d/1JicPjMkZ_Ie7GhFZHaRbpMKHASDncqvA/preview",
      "https://drive.google.com/file/d/1o3aK4HEGNMkAFjJGH41Qiat2jyC_Y3Wl/preview",
      "https://drive.google.com/file/d/1YMfpxEMI4e9xPuyzBd1y0VUDhcudUrp1/preview",
    ],
    shortDescription:
      "A hands-on training event at Vels Global School with 40+ students — focused on confidence building, public speaking, and foundational debate skills.",
    fullDescription:
      "The Vels Global School event brought Spark's training programs to a new audience just before the year's end. With 40+ students attending, it was our most attended school-level event at that point — and one of the most energetic.\n\nStudents participated in guided speaking exercises, impromptu debate rounds, and group activities designed to build stage confidence and articulate expression. The workshop format was interactive and encouraging, creating a safe space for students to step outside their comfort zones.\n\nThe feedback was overwhelmingly positive, with students requesting follow-up sessions — validating Spark's impact at the grassroots level.",
    highlights: [
      "40+ students attended",
      "Confidence-building exercises and impromptu rounds",
      "Interactive workshop format",
      "Students requested follow-up sessions",
    ],
    metrics: [
      {
        value: 40,
        suffix: "+",
        label: "Students",
        sub: "School-level workshop",
      },
      {
        value: 90,
        suffix: "%",
        label: "Positive Feedback",
        sub: "Participants wanted more",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Photo Carousel (card inline + modal use)
// ---------------------------------------------------------------------------

// Vels Global School video file ID — needs special video iframe attributes
// The 2nd media item (index 1) is the video; index 0 and index 2 are photos.
const VELS_VIDEO_FILE_ID = "1o3aK4HEGNMkAFjJGH41Qiat2jyC_Y3Wl";

function isDriveVideo(url: string): boolean {
  return url.includes(VELS_VIDEO_FILE_ID);
}

function DrivePhoto({
  src,
  alt,
  isFirstInEvent = false,
}: {
  src: string;
  alt: string;
  isFirstInEvent?: boolean;
}) {
  const isVideo = isDriveVideo(src);
  const photoScale = isFirstInEvent && !isVideo ? "160%" : "300%";

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden"
      aria-label={alt}
      role={isVideo ? "region" : "img"}
    >
      {isVideo && (
        <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-semibold pointer-events-none">
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="2,1 9,5 2,9" />
          </svg>
          Video
        </div>
      )}
      <iframe
        src={src}
        title={alt}
        allow={
          isVideo
            ? "autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope"
            : "autoplay"
        }
        allowFullScreen={isVideo}
        /* No sandbox for videos — sandbox blocks Google Drive player controls */
        {...(!isVideo
          ? {
              sandbox: "allow-same-origin allow-scripts allow-popups",
            }
          : {})}
        style={
          isVideo
            ? {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
                pointerEvents: "auto",
              }
            : {
                /* Photo iframes: oversized + centered to eliminate black bars */
                position: "absolute",
                top: "50%",
                left: "50%",
                width: photoScale,
                height: photoScale,
                transform: "translate(-50%, -50%)",
                border: "none",
                pointerEvents: "none",
              }
        }
      />
    </div>
  );
}

function PhotoCarousel({
  photos,
  title,
  compact = false,
}: {
  photos: string[];
  title: string;
  compact?: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const hasMultiple = photos.length > 1;

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + photos.length) % photos.length),
    [photos.length],
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % photos.length),
    [photos.length],
  );

  const handleDotKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") setCurrent(i);
  };

  if (photos.length === 0) return null;

  const currentPhoto = photos[current];
  const isDriveUrl = currentPhoto.includes("drive.google.com");

  return (
    <div
      className={`relative overflow-hidden rounded-xl ring-1 ring-border bg-muted group w-full ${
        compact ? "h-64" : "h-80 md:h-96"
      }`}
    >
      <AnimatePresence mode="wait">
        {isDriveUrl ? (
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <DrivePhoto
              src={currentPhoto}
              alt={`${title} - slide ${current + 1}`}
              isFirstInEvent={current === 0}
            />
          </motion.div>
        ) : (
          <motion.img
            key={current}
            src={currentPhoto}
            alt={`${title} - slide ${current + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            loading="lazy"
          />
        )}
      </AnimatePresence>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-background/70 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-background transition-all opacity-0 group-hover:opacity-100 shadow-md"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-background/70 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-background transition-all opacity-0 group-hover:opacity-100 shadow-md"
          >
            <ChevronRight size={14} />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {photos.map((photo, i) => (
              <button
                key={photo}
                type="button"
                onClick={() => setCurrent(i)}
                onKeyDown={(e) => handleDotKeyDown(e, i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === current
                    ? "bg-white w-4"
                    : "bg-white/50 hover:bg-white/80 w-1.5"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Metric Stat
// ---------------------------------------------------------------------------
function MetricStat({ metric }: { metric: Metric }) {
  const { count, ref } = useCountUp(metric.value, 1.6);

  return (
    <div ref={ref} className="flex flex-col gap-1 text-left py-5 px-2">
      <p className="text-3xl sm:text-4xl font-semibold text-foreground tabular-nums">
        {count.toLocaleString()}
        {metric.suffix}
      </p>
      <p className="font-medium text-foreground text-sm">{metric.label}</p>
      {metric.sub && (
        <p className="text-muted-foreground text-xs">{metric.sub}</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Read More Modal
// ---------------------------------------------------------------------------
function ReadMoreModal({
  event,
  onClose,
}: {
  event: EventData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!event) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [event, onClose]);

  useEffect(() => {
    document.body.style.overflow = event ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [event]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === "Enter") onClose();
            }}
            role="presentation"
          />

          <motion.div
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative z-10 bg-card border border-border rounded-2xl shadow-xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
            initial={{ scale: 0.93, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.93, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-border flex-shrink-0">
              <div className="min-w-0">
                <h2
                  id="modal-title"
                  className="font-bricolage font-bold text-xl text-foreground leading-tight"
                >
                  {event.title}
                </h2>
                <p className="text-muted-foreground text-sm mt-0.5">
                  {event.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex-shrink-0 w-8 h-8 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Badges row */}
            <div className="flex items-center gap-2 px-6 py-3 border-b border-border flex-shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted text-foreground text-xs font-semibold border border-border">
                {event.format === "Online" ? (
                  <Wifi size={10} />
                ) : (
                  <MapPin size={10} />
                )}
                {event.format}
              </span>
              <span
                className={[
                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                  event.status === "Ongoing"
                    ? "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400"
                    : "bg-muted text-muted-foreground border-border",
                ].join(" ")}
              >
                {event.status}
              </span>
              <span className="text-muted-foreground text-xs ml-1">
                {event.date}
              </span>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
              {/* Photo carousel — all photos shown in modal */}
              {event.photos.length > 0 && (
                <PhotoCarousel photos={event.photos} title={event.title} />
              )}

              <div className="space-y-3">
                {event.fullDescription.split("\n\n").map((para) => (
                  <p
                    key={para.slice(0, 40)}
                    className="text-foreground/90 text-sm leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {event.highlights.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-3 uppercase tracking-wide">
                    Highlights
                  </h3>
                  <ul className="space-y-2">
                    {event.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-foreground/80"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------
// Event Row (alternating layout — photo | text | metrics)
// ---------------------------------------------------------------------------
function EventRow({
  event,
  index,
  onReadMore,
}: {
  event: EventData;
  index: number;
  onReadMore: (event: EventData) => void;
}) {
  const reversed = index % 2 === 1;
  const hasPhotos = event.photos.length > 0;

  const handleReadMore = useCallback(
    () => onReadMore(event),
    [event, onReadMore],
  );
  const handleReadMoreKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") onReadMore(event);
    },
    [event, onReadMore],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`grid gap-8 xl:gap-12 items-center border-b border-border pb-14 mb-14 last:border-b-0 last:mb-0 ${
        hasPhotos ? "lg:grid-cols-[1fr_1.4fr_0.8fr]" : "lg:grid-cols-3"
      }`}
      data-ocid={`events.event.row.${index + 1}`}
    >
      {/* Photo column — shown on card inline */}
      {hasPhotos && (
        <div
          className={["w-full", reversed ? "lg:order-3" : "lg:order-1"].join(
            " ",
          )}
        >
          <PhotoCarousel photos={event.photos} title={event.title} compact />
        </div>
      )}

      {/* Text side */}
      <div
        className={[
          "flex flex-col gap-5 text-left",
          hasPhotos
            ? reversed
              ? "lg:order-2 lg:border-x lg:px-8 xl:px-12 border-border"
              : "lg:order-2 lg:border-x lg:px-8 xl:px-12 border-border"
            : reversed
              ? "lg:order-2 lg:col-span-2 lg:border-l lg:pl-12 xl:pl-16 border-border"
              : "lg:order-1 lg:col-span-2 lg:border-r lg:pr-12 xl:pr-16 border-border",
        ].join(" ")}
      >
        <div className="flex flex-col justify-between gap-5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                event.status === "Ongoing"
                  ? "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400"
                  : "bg-muted text-muted-foreground border-border",
              ].join(" ")}
            >
              {event.status}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted border border-border text-xs font-semibold text-muted-foreground">
              {event.format === "Online" ? (
                <Wifi size={10} />
              ) : (
                <MapPin size={10} />
              )}
              {event.format}
            </span>
            <span className="text-muted-foreground text-xs">{event.date}</span>
          </div>

          <div>
            <h3 className="font-bricolage font-bold text-foreground text-xl sm:text-2xl leading-tight mb-1">
              {event.title}
            </h3>
            <p className="text-muted-foreground text-sm font-medium">
              {event.subtitle}
            </p>
          </div>

          <p className="text-foreground/80 text-sm leading-relaxed">
            {event.shortDescription.length > 200
              ? `${event.shortDescription.slice(0, 200)}…`
              : event.shortDescription}
          </p>

          <button
            type="button"
            onClick={handleReadMore}
            onKeyDown={handleReadMoreKey}
            className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold hover:opacity-85 transition-opacity"
            data-ocid={`events.read_more.button.${index + 1}`}
          >
            Read more
          </button>
        </div>
      </div>

      {/* Metrics column */}
      <div
        className={[
          "flex flex-col divide-y divide-border self-center",
          hasPhotos ? "lg:order-3" : reversed ? "lg:order-1" : "lg:order-3",
          hasPhotos && reversed ? "lg:order-1" : "",
        ].join(" ")}
      >
        {event.metrics.map((metric, i) => (
          <MetricStat key={`${event.id}-metric-${i}`} metric={metric} />
        ))}
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Tab config
// ---------------------------------------------------------------------------
const TABS = [
  { id: "offline", label: "Offline Events", Icon: MapPin },
  { id: "online", label: "Online Events", Icon: Wifi },
] as const;
type TabId = "offline" | "online";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Events() {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash === "online") return "online";
    }
    return "offline";
  });
  const [modalEvent, setModalEvent] = useState<EventData | null>(null);

  // Sync tab when URL hash changes (e.g. navigation from header links)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "online") setActiveTab("online");
      else if (hash === "offline") setActiveTab("offline");
    };
    window.addEventListener("hashchange", onHashChange);
    // Also read hash on mount in case useState initializer ran before hydration
    onHashChange();
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const events = activeTab === "offline" ? OFFLINE_EVENTS : ONLINE_EVENTS;

  const closeModal = useCallback(() => setModalEvent(null), []);

  return (
    <div
      className="relative bg-background min-h-screen"
      data-ocid="events.page"
    >
      <InteractiveBackground />
      <BackToTop />
      <ReadMoreModal event={modalEvent} onClose={closeModal} />

      {/* Hero */}
      <div className="relative z-10 pt-28 pb-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-4"
            style={{
              background: "oklch(var(--accent) / 0.10)",
              borderColor: "oklch(var(--accent) / 0.2)",
              color: "oklch(var(--accent))",
            }}
          >
            15+ Events · 300+ Delegates · 15+ Countries
          </span>
          <h1 className="font-bricolage font-extrabold text-5xl tracking-tighter text-foreground mb-3">
            Our Events
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            From global online MUNs and DISCOMs to offline leadership workshops
            across institutions.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex justify-center mt-8" data-ocid="events.filter.tab">
          <div className="relative flex items-center gap-1 p-1 bg-card border border-border rounded-2xl shadow-xs">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors z-10"
                style={{
                  color:
                    activeTab === id
                      ? "oklch(var(--primary-foreground))"
                      : "oklch(var(--muted-foreground))",
                }}
                data-ocid={`events.${id}.tab`}
              >
                {activeTab === id && (
                  <motion.span
                    layoutId="activeTabBg"
                    className="absolute inset-0 rounded-xl bg-foreground"
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon size={14} strokeWidth={1.5} />
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Event rows */}
      <div className="relative z-10 px-4 md:px-8 pb-20">
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              data-ocid={`events.${activeTab}.section`}
            >
              {events.map((event, i) => (
                <EventRow
                  key={event.id}
                  event={event}
                  index={i}
                  onReadMore={setModalEvent}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Combined impact */}
      <div className="relative z-10 px-4 md:px-8 pb-24">
        <div className="w-full">
          <div className="border-t border-border pt-12 text-center">
            <h3 className="font-bricolage font-bold text-2xl text-foreground mb-2">
              Combined Event Impact
            </h3>
            <p className="text-muted-foreground text-sm mb-8">
              Across all Spark events, online and offline
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { value: "15+", label: "Total Events" },
                { value: "300+", label: "Global Delegates" },
                { value: "100+", label: "Offline Participants" },
                { value: "15+", label: "Countries Represented" },
                { value: "5+", label: "Institutional Events We've Held" },
                { value: "₹25K+", label: "Raised for Social Impact" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="text-center p-4 rounded-2xl bg-card border border-border"
                >
                  <div className="font-bricolage font-extrabold text-2xl text-foreground">
                    {m.value}
                  </div>
                  <div className="text-muted-foreground text-xs mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SparkFooter />
    </div>
  );
}
