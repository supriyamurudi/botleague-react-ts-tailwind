import React from "react";

// ── USER JOURNEY ──────────────────────────────────────────────
const steps = [
  {
    icon: "🔧",
    label: "BUILD YOUR\nTEAM",
    color: "border-[#7b2fff] shadow-[0_0_20px_rgba(123,47,255,0.4)]",
  },
  {
    icon: "🏛️",
    label: "COMPETE ACROSS\nINDIA",
    color: "border-[#e5173f] shadow-[0_0_20px_rgba(229,23,63,0.4)]",
  },
  {
    icon: "📊",
    label: "EARN NATIONAL\nRANKING & VALUE",
    color: "border-[#7b2fff] shadow-[0_0_20px_rgba(123,47,255,0.4)]",
  },
  {
    icon: "👥",
    label: "JOIN THE\nLEAGUE",
    color: "border-[#f5c842] shadow-[0_0_20px_rgba(245,200,66,0.3)]",
  },
];

export const UserJourney: React.FC = () => (
  <section className="bg-[#0a0a0c] px-10 py-16 text-center">
    <p className="font-display text-[10px] text-[#e5173f] tracking-[4px] uppercase mb-2">
      USER JOURNEY
    </p>
    <h2 className="font-display font-black text-2xl uppercase tracking-widest mb-2">
      YOUR PATH TO THE LEAGUE
    </h2>
    <p className="text-[#888898] text-sm mb-12">
      Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
    </p>

    <div className="flex justify-center items-start gap-0">
      {steps.map((step, i) => (
        <div
          key={i}
          className="flex-1 flex flex-col items-center relative min-w-[120px]"
        >
          {/* Connector line */}
          {i < steps.length - 1 && (
            <div className="absolute top-8 left-[calc(50%+35px)] right-0 h-px bg-gradient-to-r from-[#7b2fff] to-[#e5173f] z-0" />
          )}
          <div
            className={`relative z-10 w-16 h-16 rounded-full bg-[#18181c] border-2 flex items-center justify-center text-2xl mb-3 ${step.color}`}
          >
            {step.icon}
          </div>
          <p className="font-display text-[9px] text-[#e5173f] tracking-[3px] mb-1">
            STEP {i + 1}
          </p>
          <p className="font-heading font-bold text-xs uppercase tracking-wide whitespace-pre-line leading-tight">
            {step.label}
          </p>
        </div>
      ))}
    </div>
  </section>
);

// ── WHAT IS BOTLEAGUE ─────────────────────────────────────────
const features = [
  {
    num: "1.",
    title: "STRUCTURED EVENTS",
    desc: '"From one-off events to a year-round competitive season."',
  },
  {
    num: "2.",
    title: "DIGITAL IDENTITY",
    desc: '"Your professional robotics legacy, tracked and verified."',
  },
  {
    num: "3.",
    title: "NATIONAL RANKING",
    desc: '"Benchmark your skills against the best engineers in India."',
  },
  {
    num: "4.",
    title: "CAREER PATHWAY",
    desc: '"Turning arena victories into real-world industry opportunities."',
  },
];

export const WhatIs: React.FC = () => (
  <section className="bg-[#111114] px-10 py-14" id="programs">
    <h2 className="font-display font-black text-xl uppercase tracking-widest mb-8">
      WHAT IS BOTLEAGUE?
    </h2>
    <div className="flex gap-10 items-start">
      <div className="grid grid-cols-2 gap-x-10 gap-y-7 flex-1">
        {features.map((f) => (
          <div key={f.num}>
            <span className="font-display text-xs text-[#e5173f] tracking-widest">
              {f.num}
            </span>
            <h3 className="font-heading font-bold uppercase text-sm mt-0.5 mb-1">
              {f.title}
            </h3>
            <p className="text-xs text-[#888898]">{f.desc}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 shrink-0">
        {["📋", "⚙️", "💼", "🤖"].map((icon, i) => (
          <div
            key={i}
            className="w-16 h-16 bg-[#18181c] border border-[#2a2a32] flex items-center justify-center text-2xl"
          >
            {icon}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── CATEGORIES ────────────────────────────────────────────────
const categories = [
  {
    icon: "⬡",
    title: "MINI MAKERS",
    desc: "Where Creativity Meets Logic.",
    gold: true,
  },
  {
    icon: "💡",
    title: "JUNIOR INNOVATORS",
    desc: "Engineering & Strategy Fundamentals.",
    gold: false,
  },
  {
    icon: "⚙️",
    title: "YOUNG ENGINEERS",
    desc: "Advanced Wireless & Autonomous Control.",
    gold: false,
  },
  {
    icon: "🏆",
    title: "ROBO MINDS",
    desc: "Elite Professional Sports & Robotics.",
    gold: false,
  },
];

export const Categories: React.FC = () => (
  <section className="bg-[#111114] px-10 pt-0 pb-14">
    <h2 className="font-display font-black text-xl uppercase tracking-widest mb-6">
      CATEGORIES
    </h2>
    <div className="grid grid-cols-4 gap-4">
      {categories.map((cat) => (
        <div
          key={cat.title}
          className={`bg-[#18181c] border p-5 cursor-pointer transition-all duration-200 hover:shadow-[0_0_20px_rgba(229,23,63,0.35)] hover:border-[#e5173f] ${cat.gold ? "border-[#f5c842]" : "border-[#2a2a32]"}`}
        >
          <div
            className={`w-12 h-12 rounded-full bg-[#0a0a0c] border-2 flex items-center justify-center text-xl mb-4 ${cat.gold ? "border-[#f5c842]" : "border-[#2a2a32]"}`}
          >
            {cat.icon}
          </div>
          <h3 className="font-heading font-bold uppercase text-sm mb-1">
            {cat.title}
          </h3>
          <p className="text-xs text-[#888898] mb-4">{cat.desc}</p>
          <span className="font-heading font-bold text-xs text-[#e5173f] tracking-widest cursor-pointer hover:underline">
            LEARN MORE →
          </span>
        </div>
      ))}
    </div>
  </section>
);

// ── COMPETITION DISCIPLINES ───────────────────────────────────
type Discipline = {
  icon: string;
  label: string;
  bg: string;
  comingSoon?: boolean;
};

const disciplines: Discipline[] = [
  { icon: "🤖", label: "Robo Race", bg: "from-[#1a0a0a] to-[#3a1010]" },
  { icon: "🦾", label: "Line Follower", bg: "from-[#0a1a0a] to-[#103a10]" },
  { icon: "🚗", label: "RC Racing", bg: "from-[#0a0a1a] to-[#10103a]" },
  {
    icon: "🚁",
    label: "FPV Drone Racing & Aeromodelling",
    bg: "from-[#1a1a0a] to-[#3a2a00]",
  },
  { icon: "🏒", label: "Robo Hockey", bg: "from-[#1a0a1a] to-[#2a103a]" },
  { icon: "⚔️", label: "Robo War", bg: "from-[#0a1a1a] to-[#103030]" },
  {
    icon: "+",
    label: "Coming Soon",
    bg: "from-[#111114] to-[#111114]",
    comingSoon: true,
  },
  {
    icon: "+",
    label: "Coming Soon",
    bg: "from-[#111114] to-[#111114]",
    comingSoon: true,
  },
];

export const Disciplines: React.FC = () => (
  <section className="bg-[#0a0a0c] px-10 py-14">
    <p className="font-display text-[10px] text-[#e5173f] tracking-[4px] uppercase mb-1">
      SPORTS
    </p>
    <h2 className="font-display font-black text-xl uppercase tracking-widest mb-6">
      COMPETITION DISCIPLINES
    </h2>
    <div className="grid grid-cols-4 gap-4">
      {disciplines.map((d, i) => (
        <div
          key={i}
          className={`border cursor-pointer transition-all duration-200 ${d.comingSoon ? "border-dashed border-[#2a2a32] opacity-30 cursor-default" : "border-[#2a2a32] hover:border-[#e5173f]"}`}
        >
          <div
            className={`h-28 flex items-center justify-center text-4xl bg-gradient-to-br ${d.bg}`}
          >
            {d.comingSoon ? (
              <span className="text-2xl text-[#888898]">+</span>
            ) : (
              d.icon
            )}
          </div>
          <div
            className={`px-3 py-2 font-heading text-sm font-semibold bg-[#18181c] ${d.comingSoon ? "text-[#888898]" : "text-white"}`}
          >
            {d.label}
          </div>
        </div>
      ))}
    </div>
  </section>
);
