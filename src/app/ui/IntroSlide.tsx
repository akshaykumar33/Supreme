"use client";

import { FC } from "react";

const IntroSlide: FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full bg-black text-white font-inter px-4">
      <div className="text-center text-[2.5rem] font-normal tracking-tighter leading-snug max-w-3xl">
        Evolving the drive with{" "}
        <span className="font-bold">360-degree</span>
        <br />
        nonwoven solutions
      </div>
      <div className="mt-32 text-center text-gray-400 opacity-70 max-w-md">
        Click anywhere for next slide
        <br />
        <span className="text-sm opacity-60">(Only written for prototype)</span>
      </div>
    </main>
  );
};

export default IntroSlide;
