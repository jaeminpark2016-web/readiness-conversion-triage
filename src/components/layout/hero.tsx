import React from "react";
export function Hero() {
  return (
    <div className="bg-gradient-to-br from-primary to-[#052b66] px-8 py-14 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-white opacity-5 blur-3xl" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-widest text-primary-foreground bg-white/20 rounded-full border border-white/20 shadow-sm backdrop-blur-sm">
          IMPLEMENTATION READINESS & CONVERSION
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-5 text-white max-w-3xl leading-tight">
          Program Readiness and Conversion Support Tool
        </h1>
        <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl leading-relaxed">
          Supports country intake, readiness diagnostics, partner matching, knowledge product drafting, and post-program conversion tracking.
        </p>
      </div>
    </div>
  );
}