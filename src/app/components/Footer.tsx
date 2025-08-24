"use client";

import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const Footer: FC = () => (
  <footer className="w-screen min-h-screen bg-white relative overflow-x-hidden flex flex-col justify-end mt-2">
    <div className="flex flex-col items-center justify-start relative z-20 ">
      {/* Logo */}
      <div>
        <Link href='/'>
        <Image
          src="/assets/logo.svg"
          alt="Supreme Group Logo"
          width={190}
          height={54}
          className="mb-15 mr-[55em]"
          priority
        />
        </Link>
      </div>

      {/* Footer Grid */}
      <div
        className="flex flex-row justify-center items-start gap-[112px] mb-20 w-fit z-10
                      max-xl:gap-[52px] max-lg:gap-5 max-md:flex-col max-md:gap-4 max-md:items-center"
      >
        {/* Applications */}
        <div className="flex flex-col items-start min-w-[165px] max-md:items-center max-md:min-w-0">
          <h4 className="text-[1.12rem] font-bold tracking-wider mb-5 uppercase text-[#1c1c1c] max-sm:text-[0.82rem]">
            APPLICATIONS
          </h4>
          <ul className="list-none p-0 m-0">
            {[
              "Apparel",
              "Automotive",
              "Filtration",
              "Customised Solutions",
            ].map((text) => (
              <li key={text}>
                <Link
                  href={`/not-found/${text.toLowerCase().replace(/ /g, "-")}`}
                  className="block text-[1.1rem] text-[#424242] font-normal mb-4 last:mb-0 cursor-pointer transition-colors duration-150 hover:text-[#008cda] tracking-wide max-sm:text-[0.88rem]"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Company */}
        <div className="flex flex-col items-start min-w-[165px] max-md:items-center max-md:min-w-0">
          <h4 className="text-[1.12rem] font-bold tracking-wider mb-5 uppercase text-[#1c1c1c] max-sm:text-[0.82rem]">
            COMPANY
          </h4>
          <ul className="list-none p-0 m-0">
            {["Innovation", "Global Competency", "About Us", "Contact Us"].map(
              (text) => (
                <li key={text}>
                  <Link
                    href={`/not-found/${text.toLowerCase().replace(/ /g, "-")}`}
                    className="block text-[1.1rem] text-[#424242] font-normal mb-4 last:mb-0 cursor-pointer transition-colors duration-150 hover:text-[#008cda] tracking-wide max-sm:text-[0.88rem]"
                  >
                    {text}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
        {/* More */}
        <div className="flex flex-col items-start min-w-[165px] max-md:items-center max-md:min-w-0">
          <h4 className="text-[1.12rem] font-bold tracking-wider mb-5 uppercase text-[#1c1c1c] max-sm:text-[0.82rem]">
            MORE
          </h4>
          <ul className="list-none p-0 m-0">
            {["Careers", "Privacy Policy", "Terms and Conditions"].map(
              (text) => (
                <li key={text}>
                  <Link
                    href={`/not-found/${text.toLowerCase().replace(/ /g, "-")}`}
                    className="block text-[1.1rem] text-[#424242] font-normal mb-4 last:mb-0 cursor-pointer transition-colors duration-150 hover:text-[#008cda] tracking-wide max-sm:text-[0.88rem]"
                  >
                    {text}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
        {/* Follow Us */}
        <div className="flex flex-col items-start min-w-[165px] max-md:items-center max-md:min-w-0">
          <h4 className="text-[1.12rem] font-bold tracking-wider mb-5 uppercase text-[#1c1c1c] max-sm:text-[0.82rem]">
            FOLLOW US
          </h4>
          <ul className="list-none p-0 m-0">
            {["Twitter", "LinkedIn", "Instagram", "Medium"].map((text) => (
              <li key={text}>
                <Link
                  href={`/not-found/${text.toLowerCase().replace(/ /g, "-")}`}
                  className="block text-[1.1rem] text-[#424242] font-normal mb-4 last:mb-0 cursor-pointer transition-colors duration-150 hover:text-[#008cda] tracking-wide max-sm:text-[0.88rem]"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    {/* Base Copyright/Address */}
    <div
      className="w-[87vw] max-w-[1680px] flex flex-row justify-between items-end text-[1.01rem] mx-auto opacity-85 pb-5 z-20
                    max-md:flex-col max-md:items-center max-md:gap-2 max-sm:text-[0.73rem]"
    >
      <div className="opacity-75 text-left max-md:text-center">
        ©2023. All Rights Reserved.
      </div>
      <div className="text-right max-md:text-center">
        Supreme house: 110, 16th Road, Chembur, Mumbai – 400071.
      </div>
    </div>

    {/* Watermark (bottom right) */}
    <Image
      src="/globe.svg"
      alt=""
      width={800}
      height={200}
      className="pointer-events-none select-none opacity-[0.06] absolute bottom-0 right-0 z-0 min-w-[470px] w-[56vw]"
      draggable={false}
    />
  </footer>
);

export default Footer;
