"use client";

import { useState } from "react";
import { poppins } from "../fonts";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-[100] shadow-[0_6px_10px_-2px_rgba(0,0,0,0.25)] 
w-full h-16 sm:h-20 md:h-24 bg-diagonal-split px-4 py-2 flex items-center justify-between">


        {/* Logo */}
        <div className="flex items-center">
          <img src="/images/aapLogoNB.png" alt="Logo" className="rounded w-40 h-20" />
        </div>

        {/* Desktop Nav */}
        <div className={`hidden md:flex ${poppins.className} font-extrabold uppercase tracking-wide text-[#015A9C] text-2xl gap-x-10`}>
          <div>EMPLOYERS</div>
          <div>APPLY</div>
          <div>STAFFING</div>
          <a href="/pdf/Resume.pdf" target="_blank" rel="noopener noreferrer"><div>RESUME</div></a>
        </div>

        {/* Desktop Contact */}
        <div className="hidden md:flex">
          <button className="bg-[#015A9C] text-white font-bold uppercase tracking-wide px-6 py-3 rounded-md shadow hover:bg-[#014a82] transition">
            Contact Us
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
           onClick={() => {
    console.log("Hamburger clicked!");
    setOpen(true);
  }}
          className="md:hidden text-[#015A9C] text-4xl font-bold"
        >
          ☰
        </button>
      </nav>

      {/* Slide Menu */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-[9999] transform ${open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 md:hidden`}>
        <div className="flex flex-col p-6 gap-6 text-[#015A9C] font-extrabold uppercase tracking-wide text-xl">
          <button onClick={() => setOpen(false)} className="text-3xl self-end">✕</button>

          <div>EMPLOYERS</div>
          <div>APPLY</div>
          <div>STAFFING</div>
          <a href="/pdf/Resume.pdf" target="_blank" rel="noopener noreferrer"><div>RESUME</div></a>

          <button className="bg-[#015A9C] text-white font-bold uppercase tracking-wide px-6 py-3 rounded-md shadow hover:bg-[#014a82] transition mt-4">
            Contact Us
          </button>
        </div>
      </div>
    </>
  );
}
