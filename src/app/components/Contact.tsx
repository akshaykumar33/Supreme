"use client";

import { FC } from 'react';

const ContactPage: FC = () => {
  return (
    <div
      className="min-h-screen w-full bg-[#0067B1] flex items-center justify-center overflow-x-auto px-4 sm:px-8"
      style={{ minWidth: 1100 }}
    >
      <section
        className="flex flex-col md:flex-row justify-center items-start md:items-center gap-y-10 gap-x-[120px] max-w-[95vw] w-full max-w-[1400px]"
      >
        {/* Left Section */}
        <div className="flex flex-col max-w-md text-white">
          <h1 className="text-4xl font-medium tracking-wide leading-tight mb-4 md:text-[46px]">
            Get in touch
          </h1>
          <hr className="border-t-4 border-white w-[50px] mb-8" />
          <p className="mb-8 text-xl text-[#e4f0f9]">For general enquiries</p>
          <div className="text-lg leading-relaxed font-normal">
            <b className="block font-semibold mb-1">Address :</b>
            <p className="mb-5">110, 16th Road, Chembur, Mumbai – 400071</p>
            <b className="block font-semibold mb-1">Phone :</b>
            <p className="mb-5">+91 22 25208822</p>
            <b className="block font-semibold mb-1">Email :</b>
            <p>info@supremegroup.co.in</p>
          </div>
        </div>

        {/* Right Section (Form) */}
        <div className="flex-grow max-w-lg w-full">
          <form autoComplete="off" className="flex flex-col gap-8">
            <input
              type="text"
              name="fullname"
              placeholder="Full name"
              autoComplete="off"
              className="bg-transparent border-b-2 border-[#B2CCE3] text-white placeholder-white placeholder-opacity-75 py-2 px-0 text-lg focus:outline-none focus:border-white transition font-inter font-normal"
            />
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              autoComplete="off"
              className="bg-transparent border-b-2 border-[#B2CCE3] text-white placeholder-white placeholder-opacity-75 py-2 px-0 text-lg focus:outline-none focus:border-white transition font-inter font-normal"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              autoComplete="off"
              className="bg-transparent border-b-2 border-[#B2CCE3] text-white placeholder-white placeholder-opacity-75 py-2 px-0 text-lg focus:outline-none focus:border-white transition font-inter font-normal"
            />
            <textarea
              name="message"
              placeholder="Message"
              className="bg-transparent border-b-2 border-[#B2CCE3] text-white placeholder-white placeholder-opacity-75 py-2 px-0 text-lg resize-none focus:outline-none focus:border-white transition font-inter font-normal"
            />
            <button
              type="submit"
              className="self-start bg-white text-[#0067B1] rounded-full px-8 py-2 font-medium text-lg cursor-pointer mt-3 hover:bg-[#e8f4fa] hover:text-[#003857] transition"
            >
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
