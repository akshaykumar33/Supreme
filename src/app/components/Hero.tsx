"use client";

import { FC } from "react";

const Hero: FC = () => {
  return (
    <main className="relative flex w-screen h-screen flex-col items-center justify-center pt-[70px]">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/assets/supreme_group_assets/automotive.224e7418884105595114.mp4"
        autoPlay
        loop
        muted
        playsInline
      >
        Your browser does not support the video tag.
      </video>

      {/* Hero Inner Text */}
      <div className="flex flex-col items-center justify-center mt-20 text-center z-10 w-full max-w-screen-xl px-4 mx-auto">
        <p className="text-[1.5em] font-bold mb-5 text-white">
          Performance in motion
        </p>
        <h1 className="md:text-9xl font-extrabold leading-tight tracking-tight text-white">
          Soft Trims and NVH Solutions
        </h1>
        <h2 className="text-2xl md:text-3xl font-light text-sky-500">
          for seamless rides
        </h2>
      </div>
    </main>
  );
};

export default Hero;
