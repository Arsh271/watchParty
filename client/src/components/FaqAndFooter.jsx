const FAQS = [
  {
    q: 'How accurate is the video synchronization?',
    a: 'WatchParty broadcasts play, pause, and seek events over persistent WebSockets so everyone stays aligned within fractions of a second—even when someone scrubs to a different timestamp.',
  },
  {
    q: 'Do my friends need to install anything to join?',
    a: 'No browser extensions or desktop apps are required. Anyone with your 12-character room code can join directly from a modern desktop or mobile browser.',
  },
  {
    q: 'What video sources work in WatchParty?',
    a: 'You can host rooms with direct MP4/WebM video links and compatible web stream URLs. Just paste the link and give your room a title when creating your session.',
  },
  {
    q: 'Who controls play, pause, and seeking?',
    a: 'The host who creates the room owns playback controls and room lifecycle management, keeping movie night steady without accidental skips from guests.',
  },
  {
    q: 'Can I chat while watching in the same room?',
    a: 'Yes. Every room includes real-time room chat alongside the video timeline so viewers can share reactions and timestamps without leaving the stream.',
  },
]

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Playback sync', href: '#features' },
      { label: 'Host controls', href: '#host-controls' },
      { label: 'Live chat', href: '#features' },
    ],
  },
  {
    heading: 'Rooms',
    links: [
      { label: 'Create a room', href: '#top' },
      { label: 'Join with code', href: '#top' },
      { label: 'Private screening', href: '#top' },
      { label: 'Study streams', href: '#top' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'Sign up', href: '#top' },
      { label: 'Log in', href: '#top' },
      { label: 'Room presets', href: '#top' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Sync guidelines', href: '#faq' },
      { label: 'Browser support', href: '#faq' },
      { label: 'Accessibility', href: '#faq' },
      { label: 'Back to top', href: '#top' },
    ],
  },
]

export function FaqAndFooter() {
  return (
    <>
      <section
        id="faq"
        className="bg-white text-black py-12 md:py-16"
        aria-labelledby="faq-heading"
      >
        <div className="w-full max-w-[920px] mx-auto px-4 md:px-8">
          <h2
            id="faq-heading"
            className="font-display [font-feature-settings:'ss01'_1] text-[clamp(28px,3.2vw,36px)] font-bold leading-[1.22] text-black m-0 mb-8"
          >
            Frequently asked questions
          </h2>

          <div className="border-t border-[#e2e2e2]">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group border-b border-[#e2e2e2] details-content:overflow-clip details-content:[interpolate-size:allow-keywords] details-content:[contain:layout] not-open:details-content:h-0 motion-safe:details-content:transition-[block-size,content-visibility] motion-safe:details-content:duration-300 motion-safe:details-content:ease-in-out motion-safe:details-content:[transition-behavior:allow-discrete]"
              >
                <summary className="list-none flex items-center justify-between gap-4 py-4 text-[16px] font-medium leading-[24px] text-black cursor-pointer [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span
                    className="shrink-0 w-6 h-6 inline-flex items-center justify-center transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="5 8 10 13 15 8" />
                    </svg>
                  </span>
                </summary>
                <div className="pb-5 pr-8">
                  <p className="text-[16px] font-normal leading-[24px] text-[#5e5e5e] m-0">
                    {item.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efefef] text-black py-12 md:py-14" aria-labelledby="cta-strip-heading">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2
              id="cta-strip-heading"
              className="font-display [font-feature-settings:'ss01'_1] text-[clamp(24px,2.8vw,32px)] font-bold leading-[1.25] text-black m-0"
            >
              Ready when your crew is
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-[#5e5e5e] m-0">
              Open a WatchParty room in seconds or enter an invite code from a friend.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#top"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
            >
              Create a WatchParty
            </a>
            <a
              href="#top"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
            >
              Join with a room code
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12 md:py-16">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white no-underline"
              aria-label="WatchParty back to top"
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-white text-black"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <polygon points="4,3 4,13 13,8" fill="currentColor" />
                </svg>
              </span>
              <span className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px]">
                WatchParty
              </span>
            </a>

            <a href="#faq" className="text-[16px] font-normal leading-[24px] text-white no-underline hover:underline">
              Visit Help Center
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <h2 className="text-[16px] font-medium leading-[20px] text-white m-0">
                  {col.heading}
                </h2>
                <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[14px] font-normal leading-[20px] text-[#afafaf] hover:text-white no-underline transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#282828] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12px] font-normal leading-[20px] text-[#afafaf] m-0">
              &copy; 2026 WatchParty. Real-time synchronized video rooms.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[12px] font-normal leading-[20px] text-[#afafaf]">English (US)</span>
              <span className="text-[12px] font-normal leading-[20px] text-[#afafaf]">WebSocket Sync v1</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
