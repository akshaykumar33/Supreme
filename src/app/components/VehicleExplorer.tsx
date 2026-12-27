"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";

const dir = "/assets/supreme_group_assets/";

const vehicles = {
  passenger: {
    label: "Passenger vehicles",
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
    label: "Commercial vehicles",
    text: "Advancing nonwoven engineering for heavy-duty vehicles.",
    parts: [
      { name: "Complete", video: "Commercial Alpha.92c92d40f9116c837d1d.mp4" },
      { name: "Engine", video: "Commercial-Engine.d8957f7c027ca396858e.mp4" },
      { name: "Cabin", video: "Commercial-Cabin.69adf15a8021267cbe8c.mp4" },
    ],
  },
} as const;

type Kind = keyof typeof vehicles;

export default function VehicleExplorer() {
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
    <section id="vehicles" className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:py-16">
      <h2 className="max-w-[26ch] text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
        Evolving the drive with 360-degree nonwoven solutions
      </h2>

      <div className="mt-8 overflow-hidden rounded-3xl bg-panel shadow-lift">
        <div className="flex flex-col gap-4 p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-well p-1" role="group" aria-label="Vehicle type">
            {(Object.keys(vehicles) as Kind[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={kind === key}
                onClick={() => {
                  setKind(key);
                  setPart(0);
                }}
                className="min-h-11 rounded-full px-4 text-sm font-medium text-soft transition-colors aria-pressed:bg-ink aria-pressed:text-white sm:text-base"
              >
                {vehicles[key].label}
              </button>
            ))}
          </div>
          <p className="max-w-[44ch] text-soft">{vehicle.text}</p>
        </div>

        <div id="part-view" role="tabpanel" aria-label={`${vehicle.label}, ${current.name}`} className="overflow-hidden">
          <video
            key={current.video}
            ref={video}
            src={dir + current.video}
            className="render mx-auto aspect-video max-h-[62dvh] w-full object-contain"
            autoPlay={playing}
            loop
            muted
            playsInline
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-ink/10 p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Part of the vehicle" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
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
                className="min-h-11 rounded-full px-5 font-medium text-soft transition-colors hover:text-brand aria-selected:bg-brand aria-selected:text-white"
              >
                {item.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="min-h-11 self-start rounded-full border border-ink/25 px-5 font-medium transition-colors hover:border-brand hover:text-brand md:self-auto"
          >
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </section>
  );
}
