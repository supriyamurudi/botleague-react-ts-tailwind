import React from "react";

interface EventCardProps {
  city: string;
}

const EventCard: React.FC<EventCardProps> = ({ city }) => (
  <div className="bg-[#18181c] border border-[#2a2a32] p-4 mb-4">
    <h4 className="font-heading font-bold text-base mb-3">Event in {city}</h4>
    <div className="flex gap-6 mb-4">
      {["Date", "Location", "Category"].map((label, i) => (
        <div key={label} className="text-xs">
          <span className="block text-white font-heading font-semibold text-xs mb-0.5">
            {label}
          </span>
          <span className="text-[#888898]">
            {i === 0 ? "11/11/25" : i === 1 ? "BKC" : "Lorem"}
          </span>
        </div>
      ))}
    </div>
    <button className="w-full py-2 bg-[#e5173f] text-white font-heading font-bold text-sm tracking-widest hover:bg-[#c7102f] transition-colors duration-200">
      REGISTER
    </button>
  </div>
);

const BracketTeam: React.FC<{ name: string; dim?: boolean }> = ({
  name,
  dim = false,
}) => (
  <div
    className={`bg-[#222228] border border-[#2a2a32] px-2 py-1 text-xs font-heading w-24 ${dim ? "opacity-40 text-[#888898]" : "text-[#888898]"}`}
  >
    {name}
  </div>
);

const BracketWinner: React.FC<{ label: string; dim?: boolean }> = ({
  label,
  dim = false,
}) => (
  <div
    className={`bg-[#1a1a22] border border-[#7b2fff] px-2 py-1 text-xs font-heading w-20 text-white ${dim ? "opacity-30" : ""}`}
  >
    {label}
  </div>
);

const Events: React.FC = () => (
  <section className="bg-[#111114] px-10 py-12" id="events">
    <h2 className="font-display font-black text-xl uppercase tracking-widest mb-8 pb-3 border-b border-[#2a2a32]">
      COMPETITIONS &amp; EVENTS
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Live Now */}
      <div>
        <p className="font-heading text-xs tracking-widest text-[#e5173f] uppercase mb-4">
          🔴 LIVE NOW
        </p>
        <div className="bg-[#18181c] border border-[#2a2a32] p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="font-heading font-bold text-sm">
              Bengaluru Regionals
            </span>
            <span className="bg-[#e5173f] text-white font-heading font-bold text-[10px] px-2 py-0.5 tracking-widest">
              Ongoing
            </span>
          </div>
          <p className="text-xs text-[#888898] mb-4">Lorem Ipsum</p>

          {/* Bracket */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <BracketTeam name="Team Alpha" />
              <div className="flex-1 h-px bg-[#2a2a32]" />
              <BracketWinner label="Winner A" />
            </div>
            <div className="flex items-center gap-2">
              <BracketTeam name="Team Beta" />
              <div className="flex-1 h-px bg-[#2a2a32]" />
            </div>
            <div className="h-2" />
            <div className="flex items-center gap-2">
              <BracketTeam name="Team Gamma" />
              <div className="flex-1 h-px bg-[#2a2a32]" />
              <BracketWinner label="Winner B" />
            </div>
            <div className="flex items-center gap-2">
              <BracketTeam name="Team Delta" />
              <div className="flex-1 h-px bg-[#2a2a32]" />
            </div>
            <div className="h-2" />
            <div className="flex items-center gap-2">
              <BracketTeam name="TBD" dim />
              <div className="flex-1 h-px bg-[#2a2a32] opacity-30" />
              <BracketWinner label="Final" dim />
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming */}
      <div>
        <p className="font-heading text-xs tracking-widest text-[#888898] uppercase mb-4">
          UPCOMING
        </p>
        <EventCard city="Mumbai" />
        <EventCard city="Delhi" />
      </div>

      {/* Past Results */}
      <div>
        <p className="font-heading text-xs tracking-widest text-[#888898] uppercase mb-4">
          PAST RESULTS
        </p>
        {[
          "Bengaluru Regionals",
          "Bengaluru Regionals",
          "Bengaluru Regionals",
        ].map((r, i) => (
          <div key={i} className="border-b border-[#2a2a32] py-3">
            <h4 className="font-heading font-semibold text-sm">{r}</h4>
            <p className="text-xs text-[#888898]">Lorem Ipsum</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Events;
