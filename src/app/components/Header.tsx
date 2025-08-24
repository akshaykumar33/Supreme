"use client";

import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const Header: FC = () => {
  return (
    <nav className="fixed top-0 left-0 z-10 w-full h-[70px] bg-[#F6F7F9] flex items-center justify-between px-14 md:px-4 shadow-sm">
      {/* Logo */}
      <Link href='/'>
      <Image
        src="/assets/logo.svg"
        alt="Supreme Group Logo"
        width={160}
        height={42}
        className="h-[42px] w-auto md:h-[27px]"
        priority
      />
     </Link>
      {/* Right Side */}
      <div className="flex items-center gap-6">
        <button className="px-8 py-2 text-base font-medium rounded-full bg-[#3BC6FF] text-[#222] shadow-md hover:bg-[#00BDF2] transition">
          Contact Us
        </button>

        {/* LinkedIn SVG */}
        <span className="inline-block text-[#181818]/80 cursor-pointer">
          <svg width="22" height="22" viewBox="0 0 22 22" className="fill-neutral-800">
            <path d="M17.78 17.78h-2.6v-4.21c0-1.01-.02-2.32-1.42-2.32-1.42 0-1.64 1.11-1.64 2.25v4.28H9.52V8.8h2.49v1.22h.04c.34-.64 1.18-1.32 2.42-1.32 2.59 0 3.07 1.7 3.07 3.92v5.16zM6.32 7.58a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm1.3 10.2H5V8.8h2.62v8.98zM18.92 3H3.07C2.55 3 2 3.52 2 4.03v13.95C2 18.5 2.54 19 3.07 19h15.86c.54 0 1.07-.52 1.07-1.02V4.03C20 3.52 19.46 3 18.92 3z" />
          </svg>
        </span>

        {/* Language Icon */}
        <span className="flex items-center gap-1 cursor-pointer">
          <Image
            src="/assets/lang-icon.png"
            alt="Language"
            width={30}
            height={30}
            className="opacity-75"
          />
        </span>
      </div>
    </nav>
  );
};

export default Header;
