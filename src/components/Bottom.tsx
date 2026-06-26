import React, { useState } from "react";

// ── LEAGUE ADVANTAGE ──────────────────────────────────────────
const advantages = [
  {
    icon: "🏅",
    color: "border-[#f5c842] text-[#f5c842]",
    title: "NATIONAL RECOGNITION",
    desc: '"Benchmark your skills on India\'s official robotics leaderboard."',
  },
  {
    icon: "⚖️",
    color: "border-[#e5173f] text-[#e5173f]",
    title: "FAIR JUDGING",
    desc: '"Compete with confidence under standardized, expert-led evaluation."',
  },
  {
    icon: "💼",
    color: "border-[#7b2fff] text-[#7b2fff]",
    title: "CAREER OPS",
    desc: '"Bridge the gap between arena victories and top-tier tech placements."',
  },
  {
    icon: "⚡",
    color: "border-[#00e5ff] text-[#00e5ff]",
    title: "HIGH – ENERGY ECO",
    desc: '"Join a nationwide community of elite innovators and robotics athletes."',
  },
];

const leaderboardData = [
  { pos: "02", name: "Player Name", pts: 22090 },
  { pos: "03", name: "Player Name", pts: 20330 },
  { pos: "04", name: "Player Name", pts: 19500 },
  { pos: "05", name: "Player Name", pts: 16060 },
  { pos: "06", name: "Player Name", pts: 13805 },
  { pos: "07", name: "Player Name", pts: 13159 },
  { pos: "08", name: "Player Name", pts: 5057 },
];

export const LeagueAdvantage: React.FC = () => (
  <section className="bg-[#111114] px-10 py-14">
    <p className="font-display text-[10px] text-[#e5173f] tracking-[4px] uppercase mb-2">
      WHY REGISTER?
    </p>
    <h2 className="font-display font-black text-xl uppercase tracking-widest inline-block border-2 border-[#f5c842] px-3 py-1 mb-10">
      THE LEAGUE ADVANTAGE
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Advantages */}
      <div className="flex flex-col gap-7">
        {advantages.map((a) => (
          <div key={a.title} className="flex gap-4 items-start">
            <div
              className={`w-10 h-10 shrink-0 border bg-[#18181c] flex items-center justify-center text-lg ${a.color}`}
            >
              {a.icon}
            </div>
            <div>
              <h3 className="font-heading font-bold uppercase text-sm mb-1">
                {a.title}
              </h3>
              <p className="text-xs text-[#888898]">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="bg-[#18181c] border border-[#7b2fff] p-5 shadow-[0_0_30px_rgba(123,47,255,0.3)]">
        <p className="font-display text-xs tracking-[4px] text-center mb-5">
          LEADERBOARD
        </p>

        {/* Top player */}
        <div className="text-center border-b border-[#2a2a32] pb-4 mb-4">
          <p className="font-heading text-xs text-[#f5c842] mb-1">
            #01 · Player Name
          </p>
          <p className="font-display font-black text-4xl leading-none text-white">
            508754
          </p>
          <p className="text-xs text-[#888898] mt-1">Top Scorer</p>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-0">
          {leaderboardData.map((row, i) => (
            <div
              key={i}
              className="flex items-center gap-3 py-1.5 border-b border-[#2a2a32]/50 last:border-b-0"
            >
              <span className="w-6 text-center text-xs text-[#888898] font-heading">
                {row.pos}
              </span>
              <div className="w-6 h-6 rounded-full bg-[#7b2fff] flex items-center justify-center text-[10px] font-bold shrink-0">
                P
              </div>
              <span className="flex-1 text-xs font-heading text-white">
                {row.name}
              </span>
              <span className="text-xs font-heading font-semibold text-[#f5c842]">
                {row.pts.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ── JOIN THE ECOSYSTEM ────────────────────────────────────────
type Role = "judge" | "volunteer" | "community";
interface FormData {
  name: string;
  location: string;
  enroll: string;
}

const JoinCard: React.FC<{ title: string }> = ({ title }) => {
  const [form, setForm] = useState<FormData>({
    name: "",
    location: "",
    enroll: "",
  });

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="bg-[#18181c] border border-[#2a2a32] p-6 flex flex-col gap-3">
      <h3 className="font-heading font-bold uppercase text-xs tracking-widest border-b border-[#2a2a32] pb-3">
        {title}
      </h3>
      {(["name", "location", "enroll"] as (keyof FormData)[]).map((field) => (
        <input
          key={field}
          type="text"
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          value={form[field]}
          onChange={handleChange(field)}
          className="w-full bg-[#111114] border border-[#2a2a32] text-[#888898] placeholder-[#555560] px-3 py-2 text-sm font-body outline-none focus:border-[#e5173f] focus:text-white transition-colors duration-200"
        />
      ))}
      <button className="w-full py-2 bg-[#e5173f] text-white font-heading font-bold text-sm tracking-widest hover:bg-[#c7102f] transition-colors duration-200 mt-1">
        SIGN UP
      </button>
    </div>
  );
};

export const JoinEcosystem: React.FC = () => (
  <section className="bg-[#0a0a0c] px-10 py-14" id="community">
    <h2 className="font-display font-black text-xl uppercase tracking-widest mb-8">
      JOIN THE ECOSYSTEM
    </h2>
    <div className="grid grid-cols-3 gap-6">
      <JoinCard title="Become a Judge" />
      <JoinCard title="Volunteer" />
      <JoinCard title="Community Member" />
    </div>
  </section>
);

// ── SPONSORS ──────────────────────────────────────────────────
const sponsors = [
  { icon: "🏛️", name: "NIT DELHI" },
  { icon: "🤖", name: "INDIAN BIT" },
  { icon: "⚙️", name: "NIT SILCHAR" },
  { icon: "🚀", name: "ROBO COMPANY" },
  { icon: "🏗️", name: "IIT BOMBAY" },
  { icon: "⚡", name: "GENERAL ROBOTICS" },
];

export const Sponsors: React.FC = () => (
  <section className="bg-[#111114] px-10 py-10">
    <h2 className="font-heading font-bold text-sm tracking-[3px] uppercase text-white mb-5">
      SPONSORS
    </h2>
    <div className="grid grid-cols-3 gap-4">
      {sponsors.map((s) => (
        <div
          key={s.name}
          className="flex items-center gap-3 bg-[#18181c] border border-[#2a2a32] px-4 py-3 grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-300 cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-[#2a2a32] flex items-center justify-center text-xl shrink-0">
            {s.icon}
          </div>
          <span className="font-heading font-bold text-sm tracking-wide">
            {s.name}
          </span>
        </div>
      ))}
    </div>
  </section>
);

// ── FOOTER ────────────────────────────────────────────────────
const quickLinks = {
  col1: ["The Arena", "Episodes", "National Rankings", "Programs", "Rulebooks"],
  col2: ["Join the Team", "Sponsorships", "Help Center", "Contact Us", "Legal"],
};

const socialIcons = [
  { label: "YouTube", icon: "▶" },
  { label: "Instagram", icon: "📷" },
  { label: "Facebook", icon: "f" },
  { label: "Twitter", icon: "𝕏" },
];

export const Footer: React.FC = () => (
  <footer className="bg-[#0a0a0c] border-t border-[#2a2a32] px-10 py-10">
    <div className="grid grid-cols-2 gap-10 mb-8">
      {/* Quick Links */}
      <div>
        <h4 className="font-heading text-xs tracking-[3px] uppercase text-[#888898] mb-5">
          QUICK LINKS
        </h4>
        <div className="flex gap-16">
          {([quickLinks.col1, quickLinks.col2] as string[][]).map((col, ci) => (
            <div key={ci} className="flex flex-col gap-3">
              {col.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[#888898] text-sm font-body hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Social */}
      <div>
        <h4 className="font-heading text-xs tracking-[3px] uppercase text-[#888898] mb-5">
          SOCIAL MEDIA
        </h4>
        <div className="flex gap-4">
          {socialIcons.map((s) => (
            <button
              key={s.label}
              aria-label={s.label}
              className="w-11 h-11 border border-[#2a2a32] bg-[#18181c] flex items-center justify-center text-lg cursor-pointer hover:border-[#e5173f] hover:bg-[rgba(229,23,63,0.1)] transition-all duration-200"
            >
              {s.icon}
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-[#2a2a32] pt-6 text-center text-xs text-[#888898] font-body">
      © 2025 BotLeague. All rights reserved. India's National Ecosystem for
      Robotics Arena.
    </div>
  </footer>
);
