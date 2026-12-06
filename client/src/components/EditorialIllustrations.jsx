

export function SyncPlaybackIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full h-auto block rounded-[16px] ${className}`}
    >
      <rect width="400" height="300" rx="16" fill="#EFEFEF" />

      {/* Subtle architectural grid */}
      <line x1="40" y1="60" x2="360" y2="60" stroke="#E2E2E2" strokeWidth="1" />
      <line x1="40" y1="150" x2="360" y2="150" stroke="#E2E2E2" strokeWidth="1" />
      <line x1="40" y1="240" x2="360" y2="240" stroke="#E2E2E2" strokeWidth="1" />

      {/* Left viewer device */}
      <rect x="38" y="68" width="144" height="106" rx="12" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
      <rect x="48" y="78" width="124" height="68" rx="6" fill="#000000" />
      <polygon points="103,100 103,124 123,112" fill="#FFFFFF" />
      {/* Mini timeline */}
      <rect x="48" y="156" width="124" height="6" rx="3" fill="#E2E2E2" />
      <rect x="48" y="156" width="76" height="6" rx="3" fill="#000000" />
      <circle cx="124" cy="159" r="5" fill="#000000" />

      {/* Right viewer device */}
      <rect x="218" y="68" width="144" height="106" rx="12" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
      <rect x="228" y="78" width="124" height="68" rx="6" fill="#000000" />
      <polygon points="283,100 283,124 303,112" fill="#FFFFFF" />
      {/* Mini timeline */}
      <rect x="228" y="156" width="124" height="6" rx="3" fill="#E2E2E2" />
      <rect x="228" y="156" width="76" height="6" rx="3" fill="#000000" />
      <circle cx="304" cy="159" r="5" fill="#000000" />

      {/* Sync bridge between screens */}
      <line x1="182" y1="114" x2="218" y2="114" stroke="#000000" strokeWidth="2.5" strokeDasharray="4 4" />
      <circle cx="200" cy="114" r="14" fill="#000000" />
      <path d="M194 114H206M206 114L202 110M206 114L202 118" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Shared timecode pill at bottom */}
      <rect x="92" y="206" width="216" height="46" rx="23" fill="#000000" />
      <circle cx="120" cy="229" r="6" fill="#FFFFFF" />
      <rect x="136" y="223" width="72" height="12" rx="6" fill="#FFFFFF" />
      <rect x="220" y="223" width="66" height="12" rx="6" fill="#5E5E5E" />
    </svg>
  )
}

export function LiveChatIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full h-auto block rounded-[16px] ${className}`}
    >
      <rect width="400" height="300" rx="16" fill="#EFEFEF" />

      {/* Main theater card */}
      <rect x="32" y="42" width="336" height="216" rx="16" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />

      {/* Video canvas left */}
      <rect x="48" y="58" width="188" height="142" rx="10" fill="#000000" />
      <circle cx="142" cy="129" r="24" fill="#282828" />
      <polygon points="135,118 135,140 154,129" fill="#FFFFFF" />

      {/* Viewer avatar stack */}
      <circle cx="66" cy="224" r="13" fill="#000000" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="88" cy="224" r="13" fill="#5E5E5E" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="110" cy="224" r="13" fill="#AFAFAF" stroke="#FFFFFF" strokeWidth="2.5" />
      <rect x="134" y="218" width="84" height="12" rx="6" fill="#EFEFEF" />

      {/* Chat rail right */}
      <rect x="248" y="58" width="104" height="184" rx="10" fill="#F3F3F3" />

      {/* Chat message 1 */}
      <circle cx="264" cy="80" r="8" fill="#000000" />
      <rect x="278" y="72" width="62" height="16" rx="8" fill="#FFFFFF" />

      {/* Chat message 2 */}
      <circle cx="264" cy="112" r="8" fill="#5E5E5E" />
      <rect x="278" y="104" width="50" height="16" rx="8" fill="#FFFFFF" />

      {/* Chat message 3 (highlighted pill) */}
      <rect x="256" y="136" width="88" height="28" rx="14" fill="#000000" />
      <rect x="268" y="146" width="54" height="8" rx="4" fill="#FFFFFF" />

      {/* Chat message 4 */}
      <circle cx="264" cy="184" r="8" fill="#AFAFAF" />
      <rect x="278" y="176" width="58" height="16" rx="8" fill="#FFFFFF" />

      {/* Input box */}
      <rect x="256" y="208" width="88" height="24" rx="12" fill="#FFFFFF" stroke="#E2E2E2" strokeWidth="1.5" />
    </svg>
  )
}

export function HostConsoleIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full h-auto block rounded-[16px] ${className}`}
    >
      <rect width="400" height="300" rx="16" fill="#282828" />

      {/* Inner console frame */}
      <rect x="28" y="28" width="344" height="244" rx="16" fill="#000000" stroke="#4B4B4B" strokeWidth="1.5" />

      {/* Header bar */}
      <rect x="48" y="48" width="122" height="28" rx="14" fill="#282828" />
      <circle cx="64" cy="62" r="5" fill="#FFFFFF" />
      <rect x="76" y="58" width="76" height="8" rx="4" fill="#FFFFFF" />

      <rect x="268" y="48" width="84" height="28" rx="14" fill="#FFFFFF" />
      <rect x="284" y="58" width="52" height="8" rx="4" fill="#000000" />

      {/* Playback waveform / sync timeline */}
      <rect x="48" y="96" width="304" height="72" rx="12" fill="#282828" />
      <rect x="66" y="128" width="268" height="6" rx="3" fill="#4B4B4B" />
      <rect x="66" y="128" width="168" height="6" rx="3" fill="#FFFFFF" />
      <circle cx="234" cy="131" r="8" fill="#FFFFFF" />

      {/* Sync ticks */}
      <rect x="66" y="112" width="32" height="6" rx="3" fill="#AFAFAF" />
      <rect x="274" y="112" width="60" height="6" rx="3" fill="#AFAFAF" />

      {/* Host control rows */}
      <rect x="48" y="184" width="146" height="64" rx="12" fill="#282828" />
      <circle cx="72" cy="216" r="12" fill="#FFFFFF" />
      <rect x="94" y="206" width="78" height="8" rx="4" fill="#FFFFFF" />
      <rect x="94" y="220" width="54" height="6" rx="3" fill="#AFAFAF" />

      <rect x="206" y="184" width="146" height="64" rx="12" fill="#282828" />
      <rect x="224" y="204" width="44" height="24" rx="12" fill="#FFFFFF" />
      <circle cx="256" cy="216" r="8" fill="#000000" />
      <rect x="278" y="211" width="56" height="10" rx="5" fill="#AFAFAF" />
    </svg>
  )
}

export function ShowcaseCinemaIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1120 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full h-full block object-cover ${className}`}
    >
      <rect width="1120" height="460" fill="#000000" />

      {/* Perspective light cone */}
      <polygon points="560,24 140,340 980,340" fill="#282828" opacity="0.55" />

      {/* Widescreen screen frame */}
      <rect x="240" y="56" width="640" height="248" rx="16" fill="#000000" stroke="#4B4B4B" strokeWidth="2" />
      <rect x="264" y="80" width="592" height="176" rx="10" fill="#282828" />

      {/* Minimalist film reel / sync emblem on screen */}
      <circle cx="560" cy="168" r="44" fill="#000000" />
      <polygon points="548,148 548,188 582,168" fill="#FFFFFF" />

      {/* Synchronized timeline bar */}
      <rect x="264" y="274" width="592" height="8" rx="4" fill="#4B4B4B" />
      <rect x="264" y="274" width="356" height="8" rx="4" fill="#FFFFFF" />
      <circle cx="620" cy="278" r="7" fill="#FFFFFF" />

      {/* Geometric viewer silhouettes row */}
      <circle cx="380" cy="368" r="18" fill="#FFFFFF" />
      <path d="M352 420C352 400 364 390 380 390C396 390 408 400 408 420" fill="#FFFFFF" />

      <circle cx="500" cy="368" r="18" fill="#AFAFAF" />
      <path d="M472 420C472 400 484 390 500 390C516 390 528 400 528 420" fill="#AFAFAF" />

      <circle cx="620" cy="368" r="18" fill="#FFFFFF" />
      <path d="M592 420C592 400 604 390 620 390C636 390 648 400 648 420" fill="#FFFFFF" />

      <circle cx="740" cy="368" r="18" fill="#5E5E5E" />
      <path d="M712 420C712 400 724 390 740 390C756 390 768 400 768 420" fill="#5E5E5E" />
    </svg>
  )
}
