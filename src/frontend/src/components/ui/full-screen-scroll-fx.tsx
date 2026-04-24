// Minimal gsap-compatible stub so this file compiles without the gsap package.
// This component is not currently used — gsap is not installed in this project.
const gsap = {
  set: (_targets: unknown, _vars: unknown) => {},
  to: (_targets: unknown, _vars: unknown) => {},
  fromTo: (_targets: unknown, _from: unknown, _to: unknown) => {},
  delayedCall: (_delay: number, fn: () => void) => {
    setTimeout(fn, _delay * 1000);
  },
  registerPlugin: (..._args: unknown[]) => {},
  context: (_fn: () => void, _scope?: unknown) => ({ revert: () => {} }),
};
const ScrollTrigger = {
  create: (_config: unknown): { kill: () => void } => ({ kill: () => {} }),
  refresh: () => {},
};
import type React from "react";
import {
  type CSSProperties,
  type ReactNode,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type Section = {
  id?: string;
  background: string;
  leftLabel?: ReactNode;
  title: string | ReactNode;
  rightLabel?: ReactNode;
  renderBackground?: (active: boolean, previous: boolean) => ReactNode;
};

type Colors = Partial<{
  text: string;
  overlay: string;
  pageBg: string;
  stageBg: string;
}>;

type Durations = Partial<{
  change: number;
  snap: number;
}>;

export type FullScreenFXAPI = {
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  getIndex: () => number;
  refresh: () => void;
};

export type FullScreenFXProps = {
  sections: Section[];
  className?: string;
  style?: CSSProperties;
  fontFamily?: string;
  header?: ReactNode;
  footer?: ReactNode;
  gap?: number;
  gridPaddingX?: number;
  showProgress?: boolean;
  debug?: boolean;
  durations?: Durations;
  reduceMotion?: boolean;
  smoothScroll?: boolean;
  bgTransition?: "fade" | "wipe";
  parallaxAmount?: number;
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  initialIndex?: number;
  colors?: Colors;
  apiRef?: React.Ref<FullScreenFXAPI>;
  ariaLabel?: string;
  instanceId?: string;
  "data-ocid"?: string;
};

const clamp = (n: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, n));

export const FullScreenScrollFX = forwardRef<HTMLDivElement, FullScreenFXProps>(
  (
    {
      sections,
      className,
      style,
      fontFamily = '"Bricolage Grotesque", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      header,
      footer,
      gap = 1,
      gridPaddingX = 2,
      showProgress = true,
      debug = false,
      durations = { change: 0.7, snap: 800 },
      reduceMotion,
      bgTransition = "fade",
      parallaxAmount = 4,
      currentIndex,
      onIndexChange,
      initialIndex = 0,
      colors = {
        text: "rgba(245,245,245,0.92)",
        overlay: "rgba(0,0,0,0.45)",
        pageBg: "#0a0a0a",
        stageBg: "#000000",
      },
      apiRef,
      ariaLabel = "Full screen scroll slideshow",
      instanceId = "fx",
      "data-ocid": dataOcid,
    },
    ref,
  ) => {
    const total = sections.length;
    const [localIndex, setLocalIndex] = useState(
      clamp(initialIndex, 0, Math.max(0, total - 1)),
    );
    const isControlled = typeof currentIndex === "number";
    const index = isControlled
      ? clamp(currentIndex!, 0, Math.max(0, total - 1))
      : localIndex;

    const rootRef = useRef<HTMLDivElement | null>(null);
    const fixedRef = useRef<HTMLDivElement | null>(null);
    const fixedSectionRef = useRef<HTMLDivElement | null>(null);

    // Use a record for bg refs since we can't assign in render
    const bgRefsMap = useRef<Record<number, HTMLImageElement>>({});
    const wordRefs = useRef<HTMLSpanElement[][]>([]);

    const leftTrackRef = useRef<HTMLDivElement | null>(null);
    const rightTrackRef = useRef<HTMLDivElement | null>(null);
    const leftItemRefsMap = useRef<Record<number, HTMLButtonElement>>({});
    const rightItemRefsMap = useRef<Record<number, HTMLButtonElement>>({});

    const progressFillRef = useRef<HTMLDivElement | null>(null);
    const currentNumberRef = useRef<HTMLSpanElement | null>(null);

    const stRef = useRef<{ kill: () => void } | null>(null);
    const lastIndexRef = useRef(index);
    const isAnimatingRef = useRef(false);
    const isSnappingRef = useRef(false);
    const sectionTopRef = useRef<number[]>([]);

    const prefersReduced = useMemo(() => {
      if (typeof window === "undefined") return false;
      return (
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
      );
    }, []);
    const motionOff = reduceMotion ?? prefersReduced;

    const tempWordBucket = useRef<HTMLSpanElement[]>([]);
    const splitWords = (text: string) => {
      const words = text.split(/\s+/).filter(Boolean);
      return words.map((w, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: word index is stable within a title
        <span className="fx-word-mask" key={i}>
          <span
            className="fx-word"
            ref={(el) => {
              if (el) tempWordBucket.current.push(el);
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ));
    };

    const WordsCollector = ({ onReady }: { onReady: () => void }) => {
      // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally fire once on mount
      useEffect(() => {
        onReady();
      }, []);
      return null;
    };

    const computePositions = () => {
      const el = fixedSectionRef.current;
      if (!el) return;
      const top = el.offsetTop;
      const h = el.offsetHeight;
      const arr: number[] = [];
      for (let i = 0; i < total; i++) arr.push(top + (h * i) / total);
      sectionTopRef.current = arr;
    };

    const measureRAF = (fn: () => void) => {
      if (typeof window === "undefined") return;
      requestAnimationFrame(() => requestAnimationFrame(fn));
    };

    const measureAndCenterLists = (toIndex = index, animate = true) => {
      const centerTrack = (
        container: HTMLDivElement | null,
        items: Record<number, HTMLButtonElement>,
        isRight: boolean,
        itemCount: number,
      ) => {
        if (!container || itemCount === 0) return;
        const first = items[0];
        const second = items[1];
        if (!first) return;
        const contRect = container.getBoundingClientRect();
        let rowH = first.getBoundingClientRect().height;
        if (second) {
          rowH =
            second.getBoundingClientRect().top -
            first.getBoundingClientRect().top;
        }
        const targetY = contRect.height / 2 - rowH / 2 - toIndex * rowH;
        const prop = isRight ? rightTrackRef : leftTrackRef;
        if (!prop.current) return;
        if (animate) {
          gsap.to(prop.current, {
            y: targetY,
            duration: (durations.change ?? 0.7) * 0.9,
            ease: "power3.out",
          });
        } else {
          gsap.set(prop.current, { y: targetY });
        }
      };

      measureRAF(() => {
        measureRAF(() => {
          centerTrack(
            leftTrackRef.current,
            leftItemRefsMap.current,
            false,
            total,
          );
          centerTrack(
            rightTrackRef.current,
            rightItemRefsMap.current,
            true,
            total,
          );
        });
      });
    };

    // Inject styles dynamically to avoid style jsx
    useEffect(() => {
      const styleId = `fx-styles-${instanceId}`;
      let el = document.getElementById(styleId) as HTMLStyleElement | null;
      if (!el) {
        el = document.createElement("style");
        el.id = styleId;
        document.head.appendChild(el);
      }
      el.textContent = `
        .fx {
          width: 100%;
          overflow: hidden;
          background: var(--fx-page-bg);
          color: #000;
          font-family: var(--fx-font);
          text-transform: uppercase;
          letter-spacing: -0.02em;
        }
        .fx-debug {
          position: fixed; bottom: 10px; right: 10px; z-index: 9999;
          background: rgba(255,255,255,0.8); color: #000; padding: 6px 8px; font: 12px/1 monospace; border-radius: 4px;
        }
        .fx-fixed-section { height: ${Math.max(1, total + 1)}00vh; position: relative; }
        .fx-fixed { position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden; background: var(--fx-page-bg); }
        .fx-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: var(--fx-gap);
          padding: 0 var(--fx-grid-px);
          position: relative;
          height: 100%;
          z-index: 2;
        }
        .fx-bgs { position: absolute; inset: 0; background: var(--fx-stage-bg); z-index: 1; }
        .fx-bg { position: absolute; inset: 0; }
        .fx-bg-img {
          position: absolute; inset: -10% 0 -10% 0;
          width: 100%; height: 120%; object-fit: cover;
          filter: brightness(0.6);
          opacity: 0;
          will-change: transform, opacity;
        }
        .fx-bg-overlay { position: absolute; inset: 0; background: var(--fx-overlay); }
        .fx-header {
          grid-column: 1 / 13; align-self: start; padding-top: 6vh;
          font-size: clamp(2rem, 9vw, 9rem); line-height: 0.86; text-align: center; color: var(--fx-text);
        }
        .fx-header > * { display: block; }
        .fx-content {
          grid-column: 1 / 13;
          position: absolute; inset: 0;
          display: grid; grid-template-columns: 1fr 1.3fr 1fr;
          align-items: center;
          height: 100%;
          padding: 0 var(--fx-grid-px);
        }
        .fx-left, .fx-right {
          height: 60vh;
          overflow: hidden;
          display: grid; align-content: center;
          position: relative;
          z-index: 10;
        }
        .fx-left { justify-items: start; }
        .fx-right { justify-items: end; }
        .fx-track { will-change: transform; }
        .fx-item {
          color: var(--fx-text);
          font-weight: 800;
          letter-spacing: 0em;
          line-height: 1;
          margin: calc(var(--fx-row-gap) / 2) 0;
          opacity: 0.35;
          transition: opacity 0.3s ease, transform 0.3s ease;
          position: relative;
          font-size: clamp(0.85rem, 2vw, 1.6rem);
          user-select: none;
          cursor: pointer;
          padding: 4px 0;
          background: none;
          border: none;
          text-align: left;
          width: 100%;
        }
        .fx-right-item { text-align: right; }
        .fx-left-item.active, .fx-right-item.active { opacity: 1; }
        .fx-left-item.active { transform: translateX(10px); padding-left: 16px; }
        .fx-right-item.active { transform: translateX(-10px); padding-right: 16px; }
        .fx-left-item.active::before,
        .fx-right-item.active::after {
          content: "";
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 6px; height: 6px; background: var(--fx-text); border-radius: 50%;
        }
        .fx-left-item.active::before { left: 0; }
        .fx-right-item.active::after { right: 0; }
        .fx-center {
          display: grid; place-items: center; text-align: center; height: 60vh; overflow: hidden;
          position: relative;
        }
        .fx-featured { position: absolute; opacity: 0; visibility: hidden; }
        .fx-featured.active { opacity: 1; visibility: visible; }
        .fx-featured-title {
          margin: 0; color: var(--fx-text);
          font-weight: 900; letter-spacing: -0.01em;
          font-size: clamp(2rem, 7.5vw, 6rem);
        }
        .fx-word-mask { display: inline-block; overflow: hidden; vertical-align: middle; }
        .fx-word { display: inline-block; vertical-align: middle; }
        .fx-footer {
          grid-column: 1 / 13; align-self: end; padding-bottom: 5vh; text-align: center;
        }
        .fx-footer-title { color: var(--fx-text); font-size: clamp(1.6rem, 7vw, 7rem); font-weight: 900; letter-spacing: -0.01em; line-height: 0.9; }
        .fx-progress { width: 200px; height: 2px; margin: 1rem auto 0; background: rgba(245,245,245,0.28); position: relative; }
        .fx-progress-fill { position: absolute; inset: 0 auto 0 0; width: 0%; background: var(--fx-text); height: 100%; transition: width 0.3s ease; }
        .fx-progress-numbers { position: absolute; inset: auto 0 100% 0; display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--fx-text); margin-bottom: 6px; }
        .fx-end { height: 100vh; display: grid; place-items: center; }
        .fx-fin { transform: rotate(90deg); color: var(--fx-text); opacity: 0.4; font-size: 0.75rem; }
        @media (max-width: 900px) {
          .fx-content { grid-template-columns: 1fr; row-gap: 3vh; place-items: center; }
          .fx-left, .fx-right, .fx-center { height: auto; }
          .fx-left, .fx-right { justify-items: center; }
          .fx-track { transform: none !important; }
        }
      `;
    }, [total, instanceId]);

    // ScrollTrigger setup
    // biome-ignore lint/correctness/useExhaustiveDependencies: GSAP setup with intentional deps
    useLayoutEffect(() => {
      if (typeof window === "undefined") return;
      const fixed = fixedRef.current;
      const fs = fixedSectionRef.current;
      if (!fixed || !fs || total === 0) return;

      const bgRefsArr = Object.values(bgRefsMap.current);
      gsap.set(bgRefsArr, { opacity: 0, scale: 1.04, yPercent: 0 });
      const firstBg = bgRefsMap.current[0];
      if (firstBg) gsap.set(firstBg, { opacity: 1, scale: 1 });

      for (const [sIdxStr, words] of Object.entries(wordRefs.current)) {
        const sIdx = Number(sIdxStr);
        for (const w of words) {
          gsap.set(w, {
            yPercent: sIdx === index ? 0 : 100,
            opacity: sIdx === index ? 1 : 0,
          });
        }
      }

      computePositions();
      measureAndCenterLists(index, false);

      const st = ScrollTrigger.create({
        trigger: fs,
        start: "top top",
        end: "bottom bottom",
        pin: fixed,
        pinSpacing: true,
        onUpdate: (self) => {
          if (motionOff || isSnappingRef.current) return;
          const prog = self.progress;
          const target = Math.min(total - 1, Math.floor(prog * total));
          if (target !== lastIndexRef.current && !isAnimatingRef.current) {
            const nextIdx =
              lastIndexRef.current + (target > lastIndexRef.current ? 1 : -1);
            goTo(nextIdx, false);
          }
          if (progressFillRef.current) {
            const p = (lastIndexRef.current / (total - 1 || 1)) * 100;
            progressFillRef.current.style.width = `${p}%`;
          }
        },
      });

      stRef.current = st;

      if (initialIndex && initialIndex > 0 && initialIndex < total) {
        requestAnimationFrame(() => goTo(initialIndex, false));
      }

      const ro = new ResizeObserver(() => {
        computePositions();
        measureAndCenterLists(lastIndexRef.current, false);
        ScrollTrigger.refresh();
      });
      ro.observe(fs);

      return () => {
        ro.disconnect();
        st.kill();
        stRef.current = null;
      };
    }, [total, initialIndex, motionOff, bgTransition, parallaxAmount]);

    const changeSection = (to: number) => {
      if (to === lastIndexRef.current || isAnimatingRef.current) return;
      const from = lastIndexRef.current;
      const down = to > from;
      isAnimatingRef.current = true;

      if (!isControlled) setLocalIndex(to);
      onIndexChange?.(to);

      if (currentNumberRef.current) {
        currentNumberRef.current.textContent = String(to + 1).padStart(2, "0");
      }
      if (progressFillRef.current) {
        const p = (to / (total - 1 || 1)) * 100;
        progressFillRef.current.style.width = `${p}%`;
      }

      const D = durations.change ?? 0.7;

      const outWords = wordRefs.current[from] || [];
      const inWords = wordRefs.current[to] || [];
      if (outWords.length) {
        gsap.to(outWords, {
          yPercent: down ? -100 : 100,
          opacity: 0,
          duration: D * 0.6,
          stagger: down ? 0.03 : -0.03,
          ease: "power3.out",
        });
      }
      if (inWords.length) {
        gsap.set(inWords, { yPercent: down ? 100 : -100, opacity: 0 });
        gsap.to(inWords, {
          yPercent: 0,
          opacity: 1,
          duration: D,
          stagger: down ? 0.05 : -0.05,
          ease: "power3.out",
        });
      }

      const prevBg = bgRefsMap.current[from];
      const newBg = bgRefsMap.current[to];
      if (bgTransition === "fade") {
        if (newBg) {
          gsap.set(newBg, { opacity: 0, scale: 1.04, yPercent: down ? 1 : -1 });
          gsap.to(newBg, {
            opacity: 1,
            scale: 1,
            yPercent: 0,
            duration: D,
            ease: "power2.out",
          });
        }
        if (prevBg) {
          gsap.to(prevBg, {
            opacity: 0,
            yPercent: down ? -parallaxAmount : parallaxAmount,
            duration: D,
            ease: "power2.out",
          });
        }
      } else {
        if (newBg) {
          gsap.set(newBg, {
            opacity: 1,
            clipPath: down ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)",
            scale: 1,
            yPercent: 0,
          });
          gsap.to(newBg, {
            clipPath: "inset(0 0 0 0)",
            duration: D,
            ease: "power3.out",
          });
        }
        if (prevBg) {
          gsap.to(prevBg, {
            opacity: 0,
            duration: D * 0.8,
            ease: "power2.out",
          });
        }
      }

      measureAndCenterLists(to, true);

      for (const [iStr, el] of Object.entries(leftItemRefsMap.current)) {
        const i = Number(iStr);
        el.classList.toggle("active", i === to);
        gsap.to(el, {
          opacity: i === to ? 1 : 0.35,
          x: i === to ? 10 : 0,
          duration: D * 0.6,
          ease: "power3.out",
        });
      }
      for (const [iStr, el] of Object.entries(rightItemRefsMap.current)) {
        const i = Number(iStr);
        el.classList.toggle("active", i === to);
        gsap.to(el, {
          opacity: i === to ? 1 : 0.35,
          x: i === to ? -10 : 0,
          duration: D * 0.6,
          ease: "power3.out",
        });
      }

      gsap.delayedCall(D, () => {
        lastIndexRef.current = to;
        isAnimatingRef.current = false;
      });
    };

    const goTo = (to: number, withScroll = true) => {
      const clamped = clamp(to, 0, total - 1);
      isSnappingRef.current = true;
      changeSection(clamped);

      const pos = sectionTopRef.current[clamped];
      const snapMs = durations.snap ?? 800;

      if (withScroll && typeof window !== "undefined") {
        window.scrollTo({ top: pos, behavior: "smooth" });
        setTimeout(() => {
          isSnappingRef.current = false;
        }, snapMs);
      } else {
        setTimeout(() => {
          isSnappingRef.current = false;
        }, 10);
      }
    };

    const nextSlide = () => goTo(index + 1);
    const prevSlide = () => goTo(index - 1);

    useImperativeHandle(apiRef, () => ({
      next: nextSlide,
      prev: prevSlide,
      goTo,
      getIndex: () => index,
      refresh: () => ScrollTrigger.refresh(),
    }));

    const handleJump = (i: number) => goTo(i);

    // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally fire once on mount
    useEffect(() => {
      // Entrance stagger
      for (const [iStr, el] of Object.entries(leftItemRefsMap.current)) {
        const i = Number(iStr);
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: i === index ? 1 : 0.35,
            y: 0,
            duration: 0.5,
            delay: i * 0.06,
            ease: "power3.out",
          },
        );
      }
      for (const [iStr, el] of Object.entries(rightItemRefsMap.current)) {
        const i = Number(iStr);
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: i === index ? 1 : 0.35,
            y: 0,
            duration: 0.5,
            delay: 0.2 + i * 0.06,
            ease: "power3.out",
          },
        );
      }
      measureAndCenterLists(index, false);
    }, []);

    const cssVars: CSSProperties = {
      ["--fx-font" as string]: fontFamily,
      ["--fx-text" as string]: colors.text ?? "rgba(245,245,245,0.92)",
      ["--fx-overlay" as string]: colors.overlay ?? "rgba(0,0,0,0.45)",
      ["--fx-page-bg" as string]: colors.pageBg ?? "#0a0a0a",
      ["--fx-stage-bg" as string]: colors.stageBg ?? "#000",
      ["--fx-gap" as string]: `${gap}rem`,
      ["--fx-grid-px" as string]: `${gridPaddingX}rem`,
      ["--fx-row-gap" as string]: "12px",
    };

    return (
      <div
        ref={(node) => {
          (rootRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        className={["fx", className].filter(Boolean).join(" ")}
        style={{ ...cssVars, ...style }}
        aria-label={ariaLabel}
        data-ocid={dataOcid}
      >
        {debug && <div className="fx-debug">Section: {index}</div>}

        <div className="fx-scroll">
          <div className="fx-fixed-section" ref={fixedSectionRef}>
            <div className="fx-fixed" ref={fixedRef}>
              {/* Backgrounds */}
              <div className="fx-bgs" aria-hidden="true">
                {sections.map((s, i) => (
                  <div className="fx-bg" key={s.id ?? `bg-${i}`}>
                    {s.renderBackground ? (
                      s.renderBackground(
                        index === i,
                        lastIndexRef.current === i,
                      )
                    ) : (
                      <>
                        <img
                          ref={(el) => {
                            if (el) bgRefsMap.current[i] = el;
                          }}
                          src={s.background}
                          alt=""
                          className="fx-bg-img"
                        />
                        <div className="fx-bg-overlay" />
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Grid */}
              <div className="fx-grid">
                {header && <div className="fx-header">{header}</div>}

                <div className="fx-content">
                  {/* Left list */}
                  <nav className="fx-left" aria-label="Navigate to event">
                    <div className="fx-track" ref={leftTrackRef}>
                      {sections.map((s, i) => (
                        <button
                          type="button"
                          key={`L-${s.id ?? i}`}
                          className={`fx-item fx-left-item ${
                            i === index ? "active" : ""
                          }`}
                          ref={(el) => {
                            if (el) leftItemRefsMap.current[i] = el;
                          }}
                          onClick={() => handleJump(i)}
                          aria-pressed={i === index}
                        >
                          {s.leftLabel}
                        </button>
                      ))}
                    </div>
                  </nav>

                  {/* Center title */}
                  <div className="fx-center">
                    {sections.map((s, sIdx) => {
                      tempWordBucket.current = [];
                      const isString = typeof s.title === "string";
                      return (
                        <div
                          key={`C-${s.id ?? sIdx}`}
                          className={`fx-featured ${
                            sIdx === index ? "active" : ""
                          }`}
                        >
                          <h3 className="fx-featured-title">
                            {isString ? splitWords(s.title as string) : s.title}
                          </h3>
                          <WordsCollector
                            onReady={() => {
                              if (tempWordBucket.current.length) {
                                wordRefs.current[sIdx] = [
                                  ...tempWordBucket.current,
                                ];
                              }
                              tempWordBucket.current = [];
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Right list */}
                  <nav className="fx-right" aria-label="Navigate to event">
                    <div className="fx-track" ref={rightTrackRef}>
                      {sections.map((s, i) => (
                        <button
                          type="button"
                          key={`R-${s.id ?? i}`}
                          className={`fx-item fx-right-item ${
                            i === index ? "active" : ""
                          }`}
                          ref={(el) => {
                            if (el) rightItemRefsMap.current[i] = el;
                          }}
                          onClick={() => handleJump(i)}
                          aria-pressed={i === index}
                        >
                          {s.rightLabel}
                        </button>
                      ))}
                    </div>
                  </nav>
                </div>

                {/* Footer + progress */}
                <div className="fx-footer">
                  {footer && <div className="fx-footer-title">{footer}</div>}
                  {showProgress && (
                    <div className="fx-progress">
                      <div className="fx-progress-numbers">
                        <span ref={currentNumberRef}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{String(total).padStart(2, "0")}</span>
                      </div>
                      <div className="fx-progress-bar">
                        <div
                          className="fx-progress-fill"
                          ref={progressFillRef}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* End spacer */}
          <div className="fx-end">
            <p className="fx-fin">fin</p>
          </div>
        </div>
      </div>
    );
  },
);

FullScreenScrollFX.displayName = "FullScreenScrollFX";
