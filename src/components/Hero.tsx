import React from "react";

const Hero: React.FC = () => (
  <section
    className="relative min-h-[420px] ... px-4 pb-8 md:px-10 md:pb-10"
    style={{
      background: `
        linear-gradient(to bottom, rgba(10,10,12,0.15) 0%, rgba(10,10,12,0.75) 65%, #0a0a0c 100%),
        url('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1400&q=80') center/cover no-repeat
      `,
    }}
  >
    {/* Live Badge */}
    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 border border-[#2a2a32] px-4 py-1.5 text-xs font-heading tracking-widest whitespace-nowrap">
      <span className="w-2 h-2 rounded-full bg-[#e5173f] animate-[pulseDot_1.2s_ease-in-out_infinite]" />
      <span className="text-white font-semibold">LIVE</span>
      <span className="text-[#888898] mx-1">·</span>
      <span className="text-[#888898]">Episode 14, Bengaluru Regionals</span>
      <span className="text-[#e5173f] font-bold ml-1 cursor-pointer hover:underline">
        WATCH LIVE
      </span>
    </div>

    {/* Title */}
    <h1
      className="font-display font-black text-4xl md:text-5xl leading-[1.05] uppercase tracking-wide border-l-4 border-[#e5173f] pl-4 mb-3 text-white"
      style={{ textShadow: "0 0 40px rgba(229,23,63,0.4)" }}
    >
      India's Ultimate
      <br />
      Robotics Arena
    </h1>

    <p className="font-heading text-[#888898] text-base pl-5 mb-6">
      Build. Compete. Rank. The National Ecosystem for Robotics Arena
    </p>

    <div className="flex gap-4 pl-5">
      <button className="px-6 py-2 bg-[#e5173f] text-white font-heading font-bold text-sm tracking-widest hover:bg-[#c7102f] hover:shadow-[0_0_20px_rgba(229,23,63,0.5)] transition-all duration-200">
        CREATE ACCOUNT
      </button>
      <button className="px-6 py-2 border border-white text-white font-heading font-semibold text-sm tracking-widest hover:border-[#e5173f] hover:text-[#e5173f] transition-all duration-200">
        EXPLORE EVENTS
      </button>
    </div>
  </section>
);

export default Hero;
