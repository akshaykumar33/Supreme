"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";

const dir = "/assets/supreme_group_assets/";

const vehicles = {
  passenger: {
    label: "Passenger",
    text: "Revving up nonwoven innovation from interior to exterior.",
    parts: [
      { name: "Complete", video: "Passenger Alpha.bc06b347f5b526ad9a60.mp4" },
      { name: "Front", video: "Front.8f5fda304d3095ab6b02.mp4" },
      { name: "Cabin", video: "Cabin.3260d3e4f52b3804dae5.mp4" },
      { name: "Trunk", video: "Trunk.54bfaa734c0395172c08.mp4" },
      { name: "Exterior", video: "Exterior.a127ebb308e655c7e32c.mp4" },
    ],
  },
  commercial: {
    label: "Commercial",
    text: "Advancing nonwoven engineering for heavy-duty vehicles.",
    parts: [
      { name: "Complete", video: "Commercial Alpha.92c92d40f9116c837d1d.mp4" },
      { name: "Engine", video: "Commercial-Engine.d8957f7c027ca396858e.mp4" },
      { name: "Cabin", video: "Commercial-Cabin.69adf15a8021267cbe8c.mp4" },
    ],
  },
} as const;

type Kind = keyof typeof vehicles;

/** The opening screen: the vehicle itself, with the parts one click away. */
export default function Showroom() {
  const [kind, setKind] = useState<Kind>("passenger");
  const [part, setPart] = useState(0);
  const [playing, setPlaying] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const vehicle = vehicles[kind];
  const current = vehicle.parts[part];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (playing) video.current?.play().catch(() => setPlaying(false));
    else video.current?.pause();
  }, [playing, current.video]);

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (part + step + vehicle.parts.length) % vehicle.parts.length;
    setPart(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="vehicles" className="showroom overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 px-4 sm:px-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:grid-rows-[1fr_auto]">
        <div className="arrive relative z-10 self-center pt-10 lg:py-8">
          <h1 className="text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl xl:text-7xl">
            Soft trims and NVH solutions
          </h1>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-soft">{vehicle.text}</p>
          <div className="mt-8 flex gap-6" role="group" aria-label="Vehicle type">
            {(Object.keys(vehicles) as Kind[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={kind === key}
                onClick={() => {
                  setKind(key);
                  setPart(0);
                }}
                className="min-h-11 border-b-[3px] border-transparent text-lg font-medium text-soft transition-colors hover:text-ink aria-pressed:border-brand aria-pressed:text-ink"
              >
                {vehicles[key].label}
              </button>
            ))}
          </div>
        </div>

        <div id="part-view" role="tabpanel" aria-label={`${vehicle.label} vehicle, ${current.name}`} className="min-w-0 self-center">
          <video
            key={current.video}
            ref={video}
            src={dir + current.video}
            className="render aspect-video w-full object-contain"
            autoPlay={playing}
            loop
            muted
            playsInline
          />
        </div>

        <div className="relative z-10 flex min-w-0 flex-wrap items-center justify-between gap-4 pb-8 lg:col-span-2">
          <div
            role="tablist"
            aria-label="Part of the vehicle"
            onKeyDown={onKeyDown}
            className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-panel p-1.5 shadow-lift"
          >
            {vehicle.parts.map((item, index) => (
              <button
                key={item.name}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={part === index}
                aria-controls="part-view"
                tabIndex={part === index ? 0 : -1}
                onClick={() => setPart(index)}
                className="min-h-12 shrink-0 rounded-full px-5 font-medium text-soft transition-colors hover:text-brand aria-selected:bg-brand aria-selected:text-white sm:px-7"
              >
                {item.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="min-h-12 rounded-full border border-ink/30 px-6 font-medium transition-colors hover:border-brand hover:text-brand"
          >
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </section>
  );
}
