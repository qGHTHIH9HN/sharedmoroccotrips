"use client";
import { useEffect, useRef, useState } from "react";
import type {
  Map as GLMap,
  GeoJSONSource,
  StyleSpecification,
} from "maplibre-gl";
import {
  Play,
  Pause,
  RotateCcw,
  LocateFixed,
  Expand,
  Plus,
  Minus,
  ArrowLeft,
  Compass,
  Footprints,
  Tent,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import data from "@/lib/trek-route.json";
import TrekTravellers from "./TrekTravellers";
type XY = [number, number];
const points = data.points as [number, number, number][];
const colors = ["#efb34a", "#f08c5b", "#54d5c5", "#86b5ff", "#ce9bea"];
const stages = data.stops
  .slice(1)
  .map((stop, i) => ({
    from: data.stops[i],
    to: stop,
    km: stop.km - data.stops[i].km,
    color: colors[i],
  }));
const descriptions = [
  "Leave M’Hamid and walk towards the first overnight stop at Douaib.",
  "Follow the recorded trail from Douaib to the Erg Aït Ounir area.",
  "Walk from Erg Aït Ounir towards the dunes of Erg Zahar.",
  "Leave Erg Zahar and follow the trail towards the overnight stop at Zmaila.",
  "The final stage returns towards M’Hamid, ending at the GPX’s recorded finish point.",
];
const ALL = stages.map((s) => ({
  type: "Feature" as const,
  properties: { color: s.color },
  geometry: {
    type: "LineString" as const,
    coordinates: points
      .slice(s.from.index, s.to.index + 1)
      .map((p) => p.slice(0, 2)),
  },
}));
const bounds: [XY, XY] = [
  [Math.min(...points.map((p) => p[0])), Math.min(...points.map((p) => p[1]))],
  [Math.max(...points.map((p) => p[0])), Math.max(...points.map((p) => p[1]))],
];
const SLOT = 16000,
  TOTAL = SLOT * 5,
  HOLD = 1500,
  TRAVEL = 11000;
function locate(km: number) {
  let lo = 0,
    hi = points.length - 1;
  while (lo + 1 < hi) {
    const m = (lo + hi) >> 1;
    if (points[m][2] <= km) lo = m;
    else hi = m;
  }
  const a = points[lo],
    b = points[hi],
    f = Math.max(0, Math.min(1, (km - a[2]) / (b[2] - a[2] || 1)));
  return {
    point: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] as XY,
    index: lo,
  };
}
function sample(time: number) {
  const day = Math.min(4, Math.floor(time / SLOT)),
    local = time - day * SLOT,
    t = Math.max(0, Math.min(1, (local - HOLD) / TRAVEL));
  const fraction = t * t * (3 - 2 * t);
  const stage = stages[day];
  return {
    day,
    km: stage.from.km + (stage.to.km - stage.from.km) * fraction,
    moving: t > 0 && t < 1,
    arrived: t === 1,
  };
}
const style: StyleSpecification = {
  version: 8,
  sources: {
    satellite: {
      type: "raster",
      tiles: [
        "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      attribution:
        "Imagery © Esri, Vantor, Earthstar Geographics, GIS User Community",
    },
  },
  layers: [
    {
      id: "base",
      type: "background",
      paint: { "background-color": "#8a7859" },
    },
    {
      id: "satellite",
      type: "raster",
      source: "satellite",
      paint: { "raster-saturation": -0.2, "raster-brightness-max": 0.9 },
    },
  ],
};
export default function DesertRouteMap() {
  const host = useRef<HTMLDivElement>(null),
    map = useRef<GLMap | null>(null),
    clock = useRef(0),
    shown = useRef(true),
    followRef = useRef(false),
    readyRef = useRef(false),
    lastSource = useRef(0);
  const [time, setTime] = useState(0),
    [playing, setPlaying] = useState(false),
    [reduced, setReduced] = useState(false),
    [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false),
    [tilesError, setTilesError] = useState(false),
    [follow, setFollow] = useState(false),
    [size, setSize] = useState({ w: 1000, h: 620 }),
    [, setView] = useState(0);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => {
      setReduced(q.matches);
      setPlaying(!q.matches);
    };
    change();
    q.addEventListener("change", change);
    return () => q.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const resize = new ResizeObserver(([e]) => {
      setSize({ w: e.contentRect.width, h: e.contentRect.height });
      map.current?.resize();
    });
    resize.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        shown.current = e.isIntersecting;
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    let cancelled = false;
    import("maplibre-gl")
      .then((gl) => {
        if (cancelled) return;
        try {
          const m = new gl.Map({
            container: el,
            style,
            center: [-5.82, 29.75],
            zoom: 11,
            attributionControl: { compact: true },
            renderWorldCopies: false,
            maxZoom: 17,
            minZoom: 9,
            dragRotate: false,
            pitchWithRotate: false,
          });
          map.current = m;
          m.scrollZoom.disable();
          m.getCanvas().setAttribute(
            "aria-label",
            "Satellite map of the five-day M’Hamid desert trek",
          );
          m.on("move", () => setView((v) => v + 1));
          m.on("dragstart", () => {
            followRef.current = false;
            setFollow(false);
          });
          m.on("error", () => setTilesError(true));
          m.on("load", () => {
            if (cancelled) return;
            m.addSource("trek", {
              type: "geojson",
              data: { type: "FeatureCollection", features: ALL },
            });
            m.addLayer({
              id: "route-shadow",
              type: "line",
              source: "trek",
              layout: { "line-join": "round", "line-cap": "round" },
              paint: {
                "line-color": "#211a11",
                "line-width": 7,
                "line-opacity": 0.8,
              },
            });
            m.addLayer({
              id: "route-days",
              type: "line",
              source: "trek",
              layout: { "line-join": "round", "line-cap": "round" },
              paint: { "line-color": ["get", "color"], "line-width": 3.5 },
            });
            m.addSource("walked", {
              type: "geojson",
              data: {
                type: "Feature",
                properties: {},
                geometry: {
                  type: "LineString",
                  coordinates: [points[0].slice(0, 2), points[0].slice(0, 2)],
                },
              },
            });
            m.addLayer({
              id: "walked-line",
              type: "line",
              source: "walked",
              layout: { "line-join": "round", "line-cap": "round" },
              paint: {
                "line-color": "#fff8dc",
                "line-width": 2,
                "line-opacity": 0.95,
              },
            });
            m.fitBounds(bounds, {
              padding: { top: 90, bottom: 95, left: 70, right: 70 },
              duration: 0,
            });
            readyRef.current = true;
            setReady(true);
          });
        } catch {
          setFailed(true);
          readyRef.current = true;
        }
      })
      .catch(() => {
        setFailed(true);
        readyRef.current = true;
      });
    return () => {
      cancelled = true;
      resize.disconnect();
      io.disconnect();
      readyRef.current = false;
      map.current?.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    let frame = 0,
      previous = 0;
    const tick = (now: number) => {
      if (previous && readyRef.current && shown.current && !document.hidden) {
        clock.current = Math.min(
          TOTAL - 1,
          clock.current + Math.min(now - previous, 80),
        );
        setTime(clock.current);
        if (clock.current >= TOTAL - 1) setPlaying(false);
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const state = sample(time),
    stage = stages[state.day],
    location = locate(state.km),
    future = locate(Math.min(points[points.length - 1][2], state.km + 0.25));
  useEffect(() => {
    const m = map.current;
    if (!m || !ready) return;
    if (followRef.current) {
      m.jumpTo({ center: location.point });
    }
    if (
      time - lastSource.current > 120 ||
      time < lastSource.current ||
      !playing
    ) {
      lastSource.current = time;
      const source = m.getSource("walked") as GeoJSONSource | undefined;
      source?.setData({
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: [
            ...points.slice(0, location.index + 1).map((p) => p.slice(0, 2)),
            location.point,
          ],
        },
      });
    }
  }, [
    time,
    ready,
    playing,
    location.index,
    location.point[0],
    location.point[1],
  ]);
  function project(p: number[]): XY {
    if (map.current && ready) {
      const v = map.current.project(p as XY);
      return [v.x, v.y];
    }
    const pad = 65,
      x = (p[0] - bounds[0][0]) / (bounds[1][0] - bounds[0][0]),
      y = (p[1] - bounds[0][1]) / (bounds[1][1] - bounds[0][1]);
    return [
      pad + x * (size.w - pad * 2),
      size.h - pad - y * (size.h - pad * 2),
    ];
  }
  const pos = project(location.point);
  const facing = future.point[0] >= location.point[0] ? 1 : -1;
  function select(day: number, end = false) {
    setPlaying(false);
    clock.current = day * SLOT + (end ? HOLD + TRAVEL : 0);
    lastSource.current = -10000;
    setTime(clock.current);
    const s = stages[day];
    if (map.current && ready) {
      const ps = points.slice(s.from.index, s.to.index + 1);
      map.current.fitBounds(
        [
          [Math.min(...ps.map((p) => p[0])), Math.min(...ps.map((p) => p[1]))],
          [Math.max(...ps.map((p) => p[0])), Math.max(...ps.map((p) => p[1]))],
        ],
        { padding: 90, maxZoom: 13.5, duration: reduced ? 0 : 800 },
      );
    }
    followRef.current = false;
    setFollow(false);
  }
  function overview() {
    followRef.current = false;
    setFollow(false);
    map.current?.fitBounds(bounds, {
      padding: { top: 90, bottom: 95, left: 70, right: 70 },
      duration: reduced ? 0 : 700,
    });
  }
  function tracking() {
    const yes = !follow;
    followRef.current = yes;
    setFollow(yes);
    if (yes)
      map.current?.jumpTo({center: location.point, zoom: 13.5});
  }
  return (
    <section
      data-journey-version="gps-walking-v4"
      className="bg-[#f6eddd] text-[#3d291b]"
    >
      <header className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 border-b border-[#aa8754]/25 px-6 py-5 sm:px-10">
        <Link href="/" className="font-serif text-2xl">
          Shared Morocco
          <span className="ml-4 hidden border-l border-[#aa8754]/35 pl-4 font-sans text-[9px] tracking-[.2em] text-[#9c7b4c] uppercase sm:inline">
            Journeys on foot
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-[#8c6c42]"
        >
          <ArrowLeft className="size-3" />
          Back to the website
        </Link>
      </header>
      <div className="mx-auto max-w-[1600px] px-5 pt-9 pb-7 sm:px-10">
        <p className="mb-3 text-[10px] tracking-[.28em] text-[#a17940] uppercase">
          M’Hamid · Five days in the desert
        </p>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h1 className="mb-0! font-serif! text-5xl! leading-none! font-normal! sm:text-[65px]!">
            Follow the{" "}
            <span className="italic text-[#a17940]">real trail.</span>
          </h1>
          <p className="max-w-md text-xs leading-relaxed text-[#8c7355]">
            From Douaib to Erg Zahar and back via Zmaila. Explore the recorded
            GPS trail, with a walking traveller and caravan.
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px]">
        <div
          className="relative isolate h-[64vh] min-h-[470px] max-h-[780px] overflow-hidden bg-[#89785d] lg:h-[700px]"
          role="region"
          aria-label="Interactive trek route map"
        >
          <div ref={host} className="absolute inset-0" />
          <svg
            viewBox={`0 0 ${size.w} ${size.h}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {!ready && (
              <>
                {stages.map((s, i) => (
                  <polyline
                    key={i}
                    points={points
                      .slice(s.from.index, s.to.index + 1)
                      .map((p) => project(p).join(","))
                      .join(" ")}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="3"
                  />
                ))}
              </>
            )}
            {data.stops.map((s, i) => {
              const [x, y] = project(points[s.index]);
              return (
                <g key={s.name} transform={`translate(${x} ${y})`}>
                  <circle
                    r="8"
                    fill="#fff6df"
                    stroke={i ? colors[i - 1] : "#292116"}
                    strokeWidth="3"
                  />
                  <text
                    x={x > size.w - 160 ? -13 : 13}
                    textAnchor={x > size.w - 160 ? "end" : "start"}
                    y={i === 0 ? -14 : 5}
                    fontSize="11"
                    fontFamily="sans-serif"
                    fontWeight="600"
                    fill="#fff8e7"
                    stroke="#332a1d"
                    strokeWidth="3.5"
                    paintOrder="stroke"
                  >
                    {i === 0 ? "Start" : i === 5 ? "Finish" : `Night ${i}`} ·{" "}
                    {s.name}
                  </text>
                </g>
              );
            })}
            <TrekTravellers
              x={pos[0]}
              y={pos[1]}
              phase={time / 175}
              moving={playing && state.moving && !reduced}
              facing={facing}
            />
          </svg>
          {!ready && !failed && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#2b2418]/40 text-sm text-[#fff1d5]">
              Loading satellite map…
            </div>
          )}
          {failed && (
            <div className="absolute top-16 left-4 max-w-xs rounded bg-[#2d251a]/90 p-3 text-xs text-[#fff1d5]">
              Satellite map unavailable in this browser. The GPS route and
              animation remain visible.
            </div>
          )}
          {tilesError && ready && (
            <div className="absolute top-16 left-4 rounded bg-[#2d251a]/80 p-2 text-[10px] text-[#fff1d5]">
              Some map imagery could not load.
            </div>
          )}
          <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#221b12]/85 px-4 py-2 text-[10px] tracking-widest text-[#fff0ce] uppercase">
            <span
              className={`size-1.5 rounded-full ${playing ? "bg-[#d8ae59]" : "bg-[#b8a991]"}`}
            />
            {playing
              ? state.arrived
                ? "Overnight stop"
                : state.moving
                  ? "Walking the trail"
                  : "Preparing to walk"
              : "Explore the route"}
          </div>
          <div className="absolute top-5 right-5 flex flex-col gap-2">
            <button
              aria-label="Zoom in"
              onClick={() => map.current?.zoomIn({duration: 0})}
              className="rounded-full bg-[#fff5e3] p-3 text-[#71522e] shadow"
            >
              <Plus className="size-4" />
            </button>
            <button
              aria-label="Zoom out"
              onClick={() => map.current?.zoomOut({duration: 0})}
              className="rounded-full bg-[#fff5e3] p-3 text-[#71522e] shadow"
            >
              <Minus className="size-4" />
            </button>
            <button
              aria-label="Show whole route"
              onClick={overview}
              className="rounded-full bg-[#fff5e3] p-3 text-[#71522e] shadow"
            >
              <Expand className="size-4" />
            </button>
          </div>
          <div className="absolute bottom-10 left-5 flex flex-wrap gap-2">
            <button
              aria-pressed={follow}
              onClick={tracking}
              className={`flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs shadow ${follow ? "bg-[#bd8e41] text-[#231b11]" : "bg-[#221b12]/90 text-[#fff0ce]"}`}
            >
              <LocateFixed className="size-3.5" />
              {follow ? "Following traveller" : "Follow traveller"}
            </button>
            <button
              onClick={overview}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-[#221b12]/90 px-4 py-2.5 text-xs text-[#fff0ce]"
            >
              <Compass className="size-3.5" />
              Whole trail
            </button>
          </div>
        </div>
        <aside className="flex flex-col bg-[#2b2117] p-6 text-[#f7ecd6] sm:p-8">
          <div className="flex items-center justify-between text-[10px] tracking-[.2em] text-[#c0a377] uppercase">
            <span>Day {state.day + 1} of 5</span>
            <span>{stage.km.toFixed(1)} km</span>
          </div>
          <div className="my-6 h-px bg-[#b49565]/30" />
          <p className="mb-2 text-[10px] tracking-[.15em] text-[#bca078] uppercase">
            {stage.from.name}
          </p>
          <h2 className="mb-5! font-serif! text-4xl! leading-none! font-normal! text-[#f7ecd6]">
            {stage.to.name}
          </h2>
          <p className="text-sm leading-relaxed text-[#cfbfa7]">
            {descriptions[state.day]}
          </p>
          <div className="mt-6 flex items-center gap-3 text-xs text-[#dbb77a]">
            {state.day === 4 ? (
              <MapPin className="size-4" />
            ) : (
              <Tent className="size-4" />
            )}
            {state.day === 4
              ? "Recorded finish in the M’Hamid area"
              : `Night ${state.day + 1} · ${stage.to.name}`}
          </div>
          <div className="mt-8 flex items-end justify-between border-t border-[#b49565]/30 pt-6">
            <div>
              <span className="block text-[9px] tracking-widest text-[#a78b62] uppercase">
                Distance along track
              </span>
              <strong className="mt-1 block font-serif text-3xl font-normal">
                {state.km.toFixed(1)}{" "}
                <span className="text-base text-[#bfa77f]">
                  / {data.totalKm} km
                </span>
              </strong>
            </div>
            <Footprints className="mb-1 size-6 text-[#a58554]" />
          </div>
          <div className="mt-6 flex gap-3">
            <button
              aria-label={playing ? "Pause trek" : "Play trek"}
              onClick={() => {
                if (clock.current >= TOTAL - 1) {
                  clock.current = 0;
                  setTime(0);
                }
                setPlaying(!playing);
              }}
              className="flex min-h-12 flex-1 items-center justify-center gap-3 rounded-full bg-[#e0bb76] px-5 py-3 text-xs font-medium text-[#302314]"
            >
              {playing ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
              {playing ? "Pause journey" : "Walk the trail"}
            </button>
            <button
              aria-label="Restart trek"
              onClick={() => {
                clock.current = 0;
                lastSource.current = -10000;
                setTime(0);
                setPlaying(!reduced);
                overview();
              }}
              className="rounded-full border border-[#b49565]/50 p-3 text-[#e0bb76]"
            >
              <RotateCcw className="size-4" />
            </button>
          </div>
          <label className="mt-5 text-[10px] text-[#ba9e76]">
            Explore the journey
            <input
              aria-label="Trek progress"
              type="range"
              min="0"
              max={TOTAL - 1}
              value={time}
              onChange={(e) => {
                setPlaying(false);
                clock.current = Number(e.target.value);
                lastSource.current = -10000;
                setTime(clock.current);
              }}
              className="mt-3 block w-full accent-[#dcb66f]"
            />
          </label>
          <p className="mt-5 text-[10px] leading-relaxed text-[#9f8869]">
            {reduced
              ? "Automatic motion is off. Select a day or press play to explore."
              : "Follow each stage at your own pace, or select a day to explore its route and overnight stop. Playback is a compressed overview."}
          </p>
        </aside>
      </div>
      <nav
        className="mx-auto grid max-w-[1600px] grid-cols-1 gap-2 px-5 py-7 sm:grid-cols-2 sm:px-10 lg:grid-cols-5"
        aria-label="Choose a trek day"
      >
        {stages.map((s, i) => (
          <button
            key={s.to.name}
            aria-pressed={state.day === i}
            onClick={() => select(i)}
            className={`rounded-sm border px-4 py-4 text-left transition ${state.day === i ? "border-[#a67a3d] bg-[#eadbc2]" : "border-[#c9b18b]/40 hover:bg-[#efe3ce]"}`}
          >
            <span className="mb-2 flex items-center justify-between text-[9px] tracking-wider text-[#9b794b] uppercase">
              <span className="flex items-center gap-2">
                <i
                  className="size-2 rounded-full"
                  style={{ background: s.color }}
                />
                Day {i + 1}
              </span>
              <span>{s.km.toFixed(1)} km</span>
            </span>
            <span className="block font-serif text-xl leading-tight">
              {s.from.name.replace(" departure", "")} →{" "}
              {s.to.name.replace(" return", "")}
            </span>
          </button>
        ))}
      </nav>
      <footer className="mx-auto max-w-[1600px] border-t border-[#b39465]/25 px-6 py-6 sm:px-10">
        <p className="max-w-5xl text-[11px] leading-relaxed text-[#967c58]">
          Five-day trail overview · Approximately {data.totalKm} km along the
          recorded route. Overnight markers indicate approximate camp areas. The
          recorded start and finish are different locations in the M’Hamid area.
          Caravan symbols show progress and are not to geographic scale.
        </p>
      </footer>
    </section>
  );
}
