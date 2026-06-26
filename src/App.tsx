import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Events from './components/Events'
import { UserJourney, WhatIs, Categories, Disciplines } from './components/Sections'
import { LeagueAdvantage, JoinEcosystem, Sponsors, Footer } from './components/Bottom'

const GlowDivider: React.FC = () => (
  <div className="h-px bg-gradient-to-r from-transparent via-[#e5173f] to-transparent opacity-60" />
)

const App: React.FC = () => (
  <div className="min-h-screen bg-[#0a0a0c] text-white font-body overflow-x-hidden">
    <Navbar />
    <Hero />
    <GlowDivider />
    <Events />
    <GlowDivider />
    <UserJourney />
    <GlowDivider />
    <WhatIs />
    <GlowDivider />
    <Categories />
    <GlowDivider />
    <Disciplines />
    <GlowDivider />
    <LeagueAdvantage />
    <GlowDivider />
    <JoinEcosystem />
    <GlowDivider />
    <Sponsors />
    <GlowDivider />
    <Footer />
  </div>
)

export default App
