"use client";
import { useSyncExternalStore } from "react";
export type AdventureKind = "hiking" | "mountains" | "nomad" | "camel" | "camp";
function subscribe(notify: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}
const motionAllowed = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const serverMotion = () => false;
/** Decorative, scalable gold-line artwork; adjacent text supplies its meaning. */
export default function AdventureIcon({
  kind,
  className = "size-14",
}: {
  kind: AdventureKind;
  className?: string;
}) {
  const animate = useSyncExternalStore(subscribe, motionAllowed, serverMotion);
  return (
    <svg
      data-adventure-icon={kind}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {kind === "hiking" && (
        <>
          <path d="M5 88 23 84l14-9 16 3 17-9 24 14M7 94h85" />
          <g>
            {animate && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;0 -1.7;0 0"
                dur="3s"
                repeatCount="indefinite"
              />
            )}
            <path d="M43 21q0-10 10-10t9 10q-1 10-10 10t-9-10ZM45 14l17 2 5 4h-9M43 35l12-3 9 23-12 8-13-15zM42 36q-15-6-18 9l-4 19 16 4 7-19M29 43l9 2M23 57l13 4M54 40l12 9 15-2M57 46l8 11 16-4M80 40l6 44M48 62l-5 13-12 8 3 5 17-9 8-15M57 61l13 10-1 13 10 1v5H63l-3-15-12-7" />
          </g>
        </>
      )}
      {kind === "mountains" && (
        <>
          <path d="M5 70 27 35l13 15L57 15l37 55M18 49l9-14 8 14-7-4zM45 39l12-24 14 27-13-7-6 6M5 80l29-18 12 6 13-14 35 26" />
          <path d="M49 96C88 83 25 84 52 69q10-6 7-15" strokeWidth="2">
            {animate && (
              <animate
                attributeName="stroke-dasharray"
                values="0 120;120 0;120 0"
                dur="5s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </>
      )}
      {kind === "nomad" && (
        <>
          <path d="M59 57 76 37l20 20M62 55v23h31V55M65 58l11-7 14 7M75 52l-6 26h16zM8 89h86M18 24q0-12 12-13 13 0 13 13l-4 15-17 2zM18 24l23-8M19 30l24-8M24 29q9-5 14 0v8q-6 9-13 1zM24 34h2m7 0h2M27 40l7 1M22 43q-9 5-10 21l-3 17 17-2M22 44l17 8 5 21-18 6-9-12M26 53l-6 16 12 4M18 81q14-6 28 0l8 6H13zM54 81h30M61 81v8m15-8v8M65 72h10l-2 8h-6z" />
          <g>
            {animate && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 49 53;-6 49 53;0 49 53"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
            <path d="M31 53l13-5 11 5M34 58l12-4 8 4M52 56q-1 11 8 11t8-11zM53 57l-5-2v6l5 2M67 57l7-4-5 9M55 53h10M59 50v3" />
          </g>
          <path d="M72 59q-2 5-2 12" strokeDasharray="2 3">
            {animate && (
              <animate
                attributeName="stroke-dashoffset"
                values="0;-10"
                dur="1.2s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </>
      )}
      {kind === "camel" && (
        <>
          <path d="M4 89q23-10 46-2t45 0" />
          <g>
            {animate && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;0 -1;0 0"
                dur="3.5s"
                repeatCount="indefinite"
              />
            )}
            <path d="M15 50q-7 4-8 17M15 52q-1-17 14-17l9-12q5-6 12 0l9 12 9 3 9-20 10-1 8 5-3 6-10 1-5 27q-3 9-15 10H34q-16-1-19-14zM28 34v25h30V34M31 41h24M34 48l5-4 5 4-5 4zM47 48l4-4 5 4-5 4zM83 21h1" />
            <g>
              <path d="M23 62 17 81l-6 3M34 65l4 17 6 2" />
              {animate && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-4 28 63;4 28 63;-4 28 63"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              )}
            </g>
            <g>
              <path d="M58 65l-4 16-5 3M69 62l8 18 6 3" />
              {animate && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="4 64 63;-4 64 63;4 64 63"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              )}
            </g>
          </g>
        </>
      )}
      {kind === "camp" && (
        <>
          <path d="M5 89h90M9 55l41-20 41 20M8 56l42-9 42 9M17 56 11 86h78l-7-30M50 48 30 86h40zM50 48v38M8 56 2 86m90-30 6 30M18 78h10v8H18zM74 78h8v8h-8zM62 8q-13 2-10 14t15 8q-15-1-5-22z" />
          <g>
            <path d="m81 11 1 4 4 1-4 1-1 4-1-4-4-1 4-1zM91 30v6m-3-3h6M72 29v4m-2-2h4" />
            {animate && (
              <animate
                attributeName="opacity"
                values="1;.35;1"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </g>
        </>
      )}
    </svg>
  );
}
