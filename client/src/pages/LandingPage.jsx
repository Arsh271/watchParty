import { Navbar } from '../components/Navbar.jsx'
import { HeroSection } from '../components/HeroSection.jsx'
import { FeatureBands } from '../components/FeatureBands.jsx'
import { FaqAndFooter } from '../components/FaqAndFooter.jsx'

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-black focus:text-white focus:px-[18px] focus:py-2.5 focus:rounded-[999px] focus:text-sm focus:font-medium focus:no-underline focus:shadow-[0_2px_8px_rgba(0,0,0,0.16)]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <FeatureBands />
        <FaqAndFooter />
      </main>
    </div>
  )
}
