"use client";

import { FC } from "react";
import { useSpring, animated } from "@react-spring/web";
import Image from "next/image";

interface VehicleSlideProps {
  title: string;
  description: string;
  videoSrc: string;
  altText: string;
}

const fadeIn = {
  from: { opacity: 0, transform: "translateY(32px)" },
  to: { opacity: 1, transform: "translateY(0)" },
  config: { tension: 220, friction: 30 },
};

const VehicleSlide: FC<VehicleSlideProps> = ({
  title,
  description,
  videoSrc,
  altText,
}) => {
  const styles = useSpring(fadeIn);

  return (
    <div className="min-h-screen w-full flex flex-col bg-black text-white font-inter relative overflow-hidden px-6 md:px-20 py-12">
      <animated.div style={styles} className="flex flex-col w-full h-full">
        {/* Top Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xl md:text-2xl font-normal mb-2 tracking-tight leading-snug opacity-80">
            Evolving the drive with{" "}
            <span className="font-bold">360-degree</span>
          </p>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight leading-tight">
            nonwoven solutions
          </h2>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row justify-center items-center max-w-7xl mx-auto gap-y-12 md:gap-x-16">
          {/* Left Panel */}
          {/* Left Panel */}
          <div className="w-full md:w-auto flex-shrink-0 max-w-xs px-0 md:px-8 flex flex-row items-center justify-center md:justify-start">
            <div className="w-1 bg-white rounded opacity-80 h-[54px] md:h-[7em] mr-5"></div>
            <div>
              <h3 className="text-large font-medium mb-1">{title}</h3>
              <p className="text-xs opacity-80 max-w-xs text-center md:text-left">
                {description}
              </p>
            </div>
          </div>

          {/* Car Image Area (Much Bigger, Centered) */}
          <div className="flex-grow flex items-center justify-center relative w-full md:w-auto h-[45vh] max-w-3xl">
            <video
              width="1280"
              height="480"
              src={videoSrc}
              className="w-full h-full object-contain opacity-80 drop-shadow-xl"
              autoPlay
              loop
              muted
              playsInline
              aria-label={altText}
            />

            {/* Nav Bar + Pause Button */}
            <div className="absolute bottom-[-4.5rem] left-0 right-0 flex justify-center items-center px-8 py-4 gap-8 z-20 pointer-events-none bg-black/70 rounded-t-lg shadow-lg mx-8 md:mx-0">
              <div className="flex gap-5">
                {["Complete", "Front", "Cabin", "Trunk", "Exterior"].map(
                  (label, idx) => (
                    <div
                      key={label}
                      className={`flex flex-col items-center ${
                        idx === 0 ? "opacity-100" : "opacity-40 grayscale"
                      }`}
                    >
                      <Image
                        width={48}
                        height={48}
                        src={`/assets/icon-${label
                          .toLowerCase()
                          .replace(" ", "-")}.png`}
                        alt={label}
                        className="bg-gray-900 rounded p-1"
                      />
                      <span className="text-xs mt-1 select-none">{label}</span>
                    </div>
                  )
                )}
              </div>
              <button className="ml-12 w-10 h-10 rounded-full bg-[#232323] hover:bg-[#444] flex items-center justify-center shadow-md pointer-events-auto">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="4" y="3" width="3" height="12" />
                  <rect x="11" y="3" width="3" height="12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </animated.div>

      {/* Persistent Note */}
      <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2 w-4/5 text-center text-gray-400 opacity-70 text-sm select-none">
        Click anywhere for next slide <br />
        <span className="opacity-60">(Only written for prototype)</span>
      </div>
    </div>
  );
};

export default VehicleSlide;
