'use client'

import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/sections/hero-section'
import { MissionSection } from '@/components/sections/mission-section'
import { WorksSection } from '@/components/sections/works-section'
import { HistorySection } from '@/components/sections/history-section'
import { FounderSection } from '@/components/sections/founder-section'
import { FooterSection } from '@/components/sections/footer-section'

export default function Home() {
  return (
    <main className="relative w-full bg-[#030303]">
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <HeroSection />
      <MissionSection />
      <WorksSection />
      <HistorySection />
      <FounderSection />
      <FooterSection />
    </main>
  )
}
