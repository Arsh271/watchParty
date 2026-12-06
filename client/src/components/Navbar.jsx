import { useState } from 'react'
import LandingDialogs from './LandingDialogs.jsx'

const NAV_ITEMS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Sync features', href: '#features' },
  { label: 'Host controls', href: '#host-controls' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [authMode, setAuthMode] = useState(null)

  return (
    <>
    <header className="sticky top-0 z-40 bg-white border-b border-[#efefef]">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4 min-h-[68px]">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-black no-underline shrink-0"
          aria-label="WatchParty home"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-black text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polygon points="4,3 4,13 13,8" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px]">
            WatchParty
          </span>
        </a>

        <nav className="flex items-center gap-3 shrink-0" aria-label="Primary">
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            className="min-[900px]:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2]"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            id="site-menu"
            popover="auto"
            className="list-none m-0 fixed inset-auto top-[4.5rem] right-4 w-[min(86dvw,22rem)] max-w-[calc(100dvw-2rem)] h-fit max-h-[calc(100dvh-5.5rem)] p-4 rounded-[16px] border border-[#e2e2e2] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.16)] overflow-auto open:flex open:flex-col open:gap-1.5 min-[900px]:static min-[900px]:flex min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-1 min-[900px]:w-auto min-[900px]:max-w-none min-[900px]:h-auto min-[900px]:max-h-none min-[900px]:overflow-visible min-[900px]:p-0 min-[900px]:border-0 min-[900px]:rounded-none min-[900px]:bg-transparent min-[900px]:shadow-none min-[900px]:backdrop:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[16px] font-medium leading-[20px] inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-[999px] text-black no-underline hover:bg-[#efefef] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('signup')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
          >
            Sign up
          </button>
        </div>
      </div>
    </header>
    {authMode && (
      <LandingDialogs
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onModeChange={setAuthMode}
      />
    )}
    </>
  )
}
