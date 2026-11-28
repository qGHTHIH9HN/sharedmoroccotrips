"use client";
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  ArrowUpRight,
  Wind,
} from "lucide-react";
import Link from "next/link";
const stops = [
  {
    name: "M’hamid village",
    short: "The beginning",
    title: "Where the road becomes a trail.",
    text: "Meet your local team at the edge of the Sahara. There is time for introductions, the last preparations and a first glass of tea before setting out.",
    detail: "Meet · Prepare · Set out",
    x: 190,
  },
  {
    name: "Palm grove",
    short: "In the shade",
    title: "A quieter rhythm beneath the palms.",
    text: "Village paths lead into the palm groves. Walk in the shade, notice the small details and ease into the unhurried rhythm of the caravan.",
    detail: "Walk · Discover · Pause",
    x: 425,
  },
  {
    name: "Desert plateau",
    short: "The open desert",
    title: "Space to walk. Time to look.",
    text: "The ground turns stony and the view opens out. Your guide sets a comfortable pace across the hammada, with pauses to rest and take in the landscape.",
    detail: "Open ground · Distant ridges",
    x: 700,
  },
  {
    name: "The dunes",
    short: "Into the sand",
    title: "Follow the ridges into the quiet.",
    text: "Soft sand replaces the stony plain. Follow the caravan between the dunes, with time to pause where the light catches their changing shapes.",
    detail: "Sand ridges · Desert light",
    x: 960,
  },
  {
    name: "Night at camp",
    short: "Under the stars",
    title: "The best part is slowing down.",
    text: "The walking day ends at camp. Settle in, share tea and a meal, and enjoy an evening together beneath the open desert sky.",
    detail: "Rest · Share tea · Stay the night",
    x: 1210,
  },
];
const DURATION = 40000,
  STEP = 8000,
  HOLD = 2500;
function sample(ms: number) {
  const stage = Math.min(4, Math.floor(ms / STEP));
  const local = ms % STEP;
  const t =
    stage === 4 ? 0 : Math.max(0, Math.min(1, (local - HOLD) / (STEP - HOLD)));
  const eased = t * t * (3 - 2 * t);
  const next = Math.min(stage + 1, 4);
  const x = stops[stage].x + (stops[next].x - stops[stage].x) * eased;
  return {
    stage,
    local,
    x,
    moving: stage < 4 && t > 0 && t < 1,
    progress: (stage + eased) / 4,
  };
}
function ground(x: number) {
  return 389 + Math.sin(((x - 190) / 1020) * Math.PI * 4) * 8;
}
export default function JourneyPreview() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const viewport = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const inView = useRef(true);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(q.matches);
      setPlaying(!q.matches);
    };
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const resize = new ResizeObserver(([entry]) =>
      setViewportWidth(entry.contentRect.width),
    );
    resize.observe(el);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    let id = 0,
      last = 0;
    const tick = (now: number) => {
      if (last && inView.current && !document.hidden) {
        clock.current = (clock.current + Math.min(now - last, 80)) % DURATION;
        setTime(clock.current);
      }
      last = now;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  const state = sample(time);
  const current = stops[state.stage];
  const sceneWidth = Math.max(viewportWidth, 1050);
  const scale = sceneWidth / 1400;
  const pan = Math.max(
    0,
    Math.min(
      sceneWidth - viewportWidth,
      state.x * scale - viewportWidth * 0.58,
    ),
  );
  const bob = state.moving && !reduced ? Math.sin(time / 180) * 1.1 : 0;
  const fade = !playing || reduced ? 1 :
    state.stage === 4 && state.local > 7400
      ? Math.max(0, (8000 - state.local) / 600)
      : state.stage === 0 && state.local < 600
        ? state.local / 600
        : 1;
  function seek(index: number) {
    clock.current = index * STEP;
    setTime(clock.current);
    setPlaying(false);
  }
  function scrub(value: number) {
    const distance = value * 4;
    const stage = Math.min(4, Math.floor(distance));
    const fraction = distance - stage;
    let lo = 0,
      hi = 1;
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2;
      if (m * m * (3 - 2 * m) < fraction) lo = m;
      else hi = m;
    }
    clock.current =
      stage === 4
        ? 32000
        : stage * STEP + HOLD + ((lo + hi) / 2) * (STEP - HOLD);
    setTime(clock.current);
    setPlaying(false);
  }
  return (
    <section
      data-journey-version="photoreal-v3"
      className="bg-[#f6eddd] text-[#3b291a]"
    >
      <header className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 border-b border-[#a38354]/20 px-6 py-5 sm:px-12">
        <Link href="/" className="font-serif text-2xl tracking-tight">
          Shared Morocco
          <span className="ml-3 hidden border-l border-[#a38354]/40 pl-3 font-sans text-[9px] tracking-[.2em] text-[#997547] uppercase sm:inline">
            A journey through the Sahara
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-[#80613a]"
        >
          <ArrowLeft className="size-3" />
          Back to the website
        </Link>
      </header>
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-8 sm:px-12 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="mb-4 text-[10px] tracking-[.3em] text-[#9b733b] uppercase">
              The Sahara · One step at a time
            </p>
            <h1 className="mb-4! font-serif! text-[52px]! leading-[.93]! font-normal! tracking-[-.025em]! sm:text-[76px]!">
              A trail. A caravan.
              <br />
              <span className="italic text-[#9d733a]">A different rhythm.</span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#846c50]">
              Watch the journey unfold from village paths to a night in the
              dunes. Follow the caravan, or choose a stop to explore.
            </p>
          </div>
          <div className="flex items-center gap-3 pb-1 text-[10px] tracking-[.15em] text-[#997547] uppercase">
            <span className="size-1.5 rounded-full bg-[#a67c3c]" />
            {playing
              ? state.moving
                ? "Following the caravan"
                : "A moment to pause"
              : "Explore at your own pace"}
          </div>
        </div>
      </div>
      <div
        className="relative overflow-hidden border-y border-[#a38354]/20 bg-[#faeacd]"
        ref={viewport}
        style={{ height: sceneWidth / 3 }}
      >
        <div
          className="absolute top-0 left-0"
          style={{
            width: sceneWidth,
            height: sceneWidth / 3,
            transform: `translateX(${-pan}px)`,
          }}
        >
          <svg
            viewBox="0 0 1400 466.667"
            role="img"
            aria-label="Photorealistic scene of a nomad leading two camels through a Moroccan desert landscape"
            className="block h-full w-full"
          >
            <defs>
              <linearGradient id="photo-label-shade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#241d13" stopOpacity="0"/><stop offset="1" stopColor="#241d13" stopOpacity=".72"/></linearGradient>
              <linearGradient id="route-light">
                <stop stopColor="#af7d31" />
                <stop offset="1" stopColor="#dfb569" />
              </linearGradient>
              <filter
                id="caravan-shadow"
                x="-20%"
                y="-100%"
                width="140%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            <image
              href="/journey/landscape-realistic-v3.webp"
              x="0"
              y="0"
              width="1400"
              height="466.667"
              preserveAspectRatio="xMidYMid meet"
            />
            <path
              d="M190 389Q320 372 425 391T700 389T960 391T1210 389"
              fill="none"
              stroke="#ad8448"
              strokeWidth="1.2"
              strokeDasharray="1 7"
              strokeLinecap="round"
              opacity=".5"
            />
            <path
              d="M190 389Q320 372 425 391T700 389T960 391T1210 389"
              pathLength="1"
              fill="none"
              stroke="url(#route-light)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${state.progress} 1`}
              opacity=".8"
            />
            <g
              transform={`translate(${state.x - 170} ${ground(state.x) - 124 + bob})`}
              opacity={fade}
              data-caravan-x={state.x.toFixed(2)}
            >
              <ellipse
                cx="170"
                cy="122"
                rx="137"
                ry="3.7"
                fill="#80541e"
                opacity=".13"
                filter="url(#caravan-shadow)"
              />
              <image
                href="/journey/caravan-realistic-v3.webp"
                width="340"
                height="113"
                y="7"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
            <rect x="0" y="395" width="1400" height="72" fill="url(#photo-label-shade)" />
            {stops.map((s, i) => (
              <g key={s.name}>
                <circle
                  cx={s.x}
                  cy="421"
                  r={state.stage === i ? 6 : 3}
                  fill={state.stage === i ? "#a47735" : "#bea079"}
                  stroke="#fff5e2"
                  strokeWidth="2"
                />
                {state.stage === i && (
                  <circle
                    cx={s.x}
                    cy="421"
                    r="11"
                    fill="none"
                    stroke="#ad8448"
                    strokeWidth=".7"
                    opacity=".55"
                  />
                )}
                <text
                  x={s.x}
                  y="452"
                  textAnchor="middle"
                  fill={state.stage === i ? "#fff0d5" : "#f0dfc4"}
                  fontFamily="Georgia,serif"
                  fontSize="15"
                >
                  {String(i + 1).padStart(2, "0")} · {s.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 rounded-full border border-[#bc9b68]/30 bg-[#fff5e5]/85 px-3 py-2 text-[9px] tracking-widest text-[#8f6c37] uppercase">
          <Wind className="size-3" />
          Explore the Sahara in motion
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
        <div className="grid border-b border-[#a38354]/25 lg:grid-cols-[1fr_340px]">
          <div className="py-8 sm:py-10 lg:pr-12">
            <div className="mb-4 flex items-center gap-4">
              <span className="font-serif text-5xl leading-none text-[#c4a475]">
                {String(state.stage + 1).padStart(2, "0")}
              </span>
              <div className="text-[9px] leading-relaxed tracking-[.2em] text-[#997547] uppercase">
                <p>{current.name}</p>
                <p className="mt-1 text-[#b69a73]">{current.short}</p>
              </div>
            </div>
            <div key={state.stage}>
              <h2 className="mb-4! max-w-2xl font-serif! text-4xl! leading-none! font-normal! sm:text-[46px]!">
                {current.title}
              </h2>
              <p className="max-w-xl text-sm leading-[1.8] text-[#826a4f]">
                {current.text}
              </p>
              <p className="mt-5 text-[10px] tracking-[.12em] text-[#a37e48] uppercase">
                {current.detail}
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-5 border-t border-[#a38354]/20 py-8 lg:border-t-0 lg:border-l lg:pl-9">
            <div className="flex items-center justify-between">
              <p className="text-[9px] tracking-[.2em] text-[#997547] uppercase">
                Your pace. Your journey.
              </p>
              <span className="font-serif text-lg text-[#b19366]">
                {state.stage + 1} / 5
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause journey" : "Play journey"}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 rounded-full bg-[#42301f] px-6 py-3 text-xs text-[#f6e7cc] transition hover:bg-[#745329]"
              >
                {playing ? (
                  <Pause className="size-3.5" />
                ) : (
                  <Play className="size-3.5" />
                )}
                {playing ? "Pause the journey" : "Follow the caravan"}
              </button>
              <button
                aria-label="Restart journey"
                onClick={() => {
                  clock.current = 0;
                  setTime(0);
                  setPlaying(!reduced);
                }}
                className="rounded-full border border-[#a38354]/35 p-3.5 text-[#8d6c40] transition hover:bg-[#eadcc6]"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>
            <label className="text-[10px] text-[#9c805e]">
              Move along the trail
              <input
                aria-label="Journey progress"
                type="range"
                min="0"
                max="1000"
                value={state.progress * 1000}
                onChange={(e) => scrub(Number(e.target.value) / 1000)}
                className="mt-3 block w-full accent-[#97713b]"
              />
            </label>
            <p className="text-[10px] leading-relaxed text-[#ab9270]">
              {reduced
                ? "Automatic motion is off. Choose a stop or press play to explore."
                : "The caravan pauses at each stop. You can also select a place below."}
            </p>
          </div>
        </div>
        <nav
          aria-label="Choose a journey stop"
          className="grid grid-cols-2 gap-2 py-7 sm:grid-cols-5"
        >
          {stops.map((s, i) => (
            <button
              key={s.name}
              onClick={() => seek(i)}
              aria-pressed={state.stage === i}
              className={`group flex min-h-20 items-center gap-3 rounded-sm border px-4 py-4 text-left transition ${state.stage === i ? "border-[#a57a3d] bg-[#ecdfc7]" : "border-transparent hover:border-[#cdb58e] hover:bg-[#f0e4d0]"}`}
            >
              <span className="font-serif text-2xl text-[#b19160]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] leading-relaxed text-[#795c37]">
                {s.name}
                <span className="mt-1 block text-[9px] text-[#ae9470]">
                  {s.short}
                </span>
              </span>
            </button>
          ))}
        </nav>
      </div>
      <footer className="border-t border-[#a38354]/20 bg-[#eadcc5]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-7 px-6 py-7 sm:px-12">
          <p className="max-w-xl text-[10px] leading-relaxed text-[#987c57]">
            Interactive style preview · AI-created photorealistic scenery and caravan,
            with illustrative stops. Not photographs of an actual departure or a
            geographical map. The final route will follow your chosen trek.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-4 border-b border-[#a38354]/60 pb-2 font-serif text-xl text-[#765229]"
          >
            Let’s plan your real journey <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </footer>
    </section>
  );
}
