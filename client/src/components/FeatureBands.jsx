import {
  HostConsoleIllustration,
  LiveChatIllustration,
  ShowcaseCinemaIllustration,
  SyncPlaybackIllustration,
} from './EditorialIllustrations.jsx'

const STEPS = [
  {
    step: '01',
    title: 'Create a room',
    description:
      'Give your session a title, paste a video link, and get an instant 12-character invite code.',
  },
  {
    step: '02',
    title: 'Share the code',
    description:
      'Send the room code to friends. Anyone joins straight from their browser with zero plugins.',
  },
  {
    step: '03',
    title: 'Watch in sync',
    description:
      'Play, pause, and scrub together on a single shared clock while chatting right beside the stream.',
  },
]

export function FeatureBands() {
  return (
    <>
      <section
        id="features"
        className="bg-white text-black py-12 md:py-16"
        aria-labelledby="features-heading"
      >
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col gap-12">
          <div className="max-w-[540px]">
            <h2
              id="features-heading"
              className="font-display [font-feature-settings:'ss01'_1] text-[clamp(28px,3.2vw,36px)] font-bold leading-[1.22] text-black m-0"
            >
              Built for real-time watching
            </h2>
          </div>

          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <SyncPlaybackIllustration />
            </div>
            <div className="md:col-span-6 flex flex-col items-start gap-4 md:pl-4">
              <h3 className="font-display [font-feature-settings:'ss01'_1] text-[clamp(24px,2.8vw,32px)] font-bold leading-[1.25] text-black m-0">
                Sub-second playback sync
              </h3>
              <p className="text-[16px] font-normal leading-[24px] text-[#5e5e5e] m-0 max-w-[42ch]">
                Every play, pause, and timeline seek broadcasts over WebSockets in real time. No manual countdowns—everyone reacts to the exact same frame together.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#top"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
                >
                  Create a sync room
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#e2e2e2]"
                >
                  See how it works
                </a>
              </div>
            </div>
          </article>

          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6 order-2 md:order-1 flex flex-col items-start gap-4 md:pr-4">
              <h3 className="font-display [font-feature-settings:'ss01'_1] text-[clamp(24px,2.8vw,32px)] font-bold leading-[1.25] text-black m-0">
                Live room chat, right beside the stream
              </h3>
              <p className="text-[16px] font-normal leading-[24px] text-[#5e5e5e] m-0 max-w-[42ch]">
                Keep commentary, timestamps, and group reactions pinned next to the video player. Stay connected with your room without alt-tabbing out of movie night.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#top"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
                >
                  Join with a code
                </a>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2]"
                >
                  Create free account
                </button>
              </div>
            </div>
            <div className="md:col-span-6 order-1 md:order-2">
              <LiveChatIllustration />
            </div>
          </article>
        </div>
      </section>

      <section
        id="host-controls"
        className="bg-black text-white py-14 md:py-20"
        aria-labelledby="host-heading"
      >
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <span className="text-[12px] leading-[20px] uppercase font-medium tracking-wider text-[#afafaf]">
              HOST CONTROLS
            </span>
            <h2
              id="host-heading"
              className="font-display [font-feature-settings:'ss01'_1] text-[clamp(28px,3.2vw,36px)] font-bold leading-[1.22] text-white m-0"
            >
              Run the room without the chaos
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-[#afafaf] m-0 max-w-[44ch]">
              As the room host, you hold playback authority. Start or pause the stream for the whole group, manage the video link, and close the room cleanly when credits roll.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#top"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
              >
                Host a private room
              </a>
              <button
                type="button"
                className="text-[16px] font-normal leading-[24px] text-white underline underline-offset-4 bg-transparent border-0 cursor-pointer px-1 py-2"
              >
                Sign in to manage rooms
              </button>
            </div>
          </div>

          <div className="md:col-span-6">
            <HostConsoleIllustration />
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="bg-white text-black py-12 md:py-16"
        aria-labelledby="steps-heading"
      >
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <h2
            id="steps-heading"
            className="font-display [font-feature-settings:'ss01'_1] text-[clamp(28px,3.2vw,36px)] font-bold leading-[1.22] text-black m-0 max-w-[20ch]"
          >
            From link to watch party in three steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#efefef] text-black rounded-[16px] p-6 flex flex-col gap-3"
              >
                <span className="text-[14px] font-medium leading-[16px] inline-flex items-center justify-center w-9 h-9 rounded-full bg-black text-white">
                  {item.step}
                </span>
                <h3 className="font-display [font-feature-settings:'ss01'_1] text-[24px] font-bold leading-[32px] text-black m-0">
                  {item.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24px] text-[#5e5e5e] m-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-black py-4 md:py-8" aria-labelledby="showcase-heading">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="relative overflow-hidden rounded-[16px] bg-black text-white min-h-[340px] md:min-h-[420px] flex items-end">
            <div className="absolute inset-0">
              <ShowcaseCinemaIllustration />
            </div>
            <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 bg-gradient-to-t from-black via-black/70 to-transparent">
              <div className="flex flex-col gap-2 max-w-[520px]">
                <h2
                  id="showcase-heading"
                  className="font-display [font-feature-settings:'ss01'_1] text-[clamp(34px,4.5vw,52px)] font-bold leading-[1.23] text-white m-0"
                >
                  Cinema nights, anywhere
                </h2>
                <p className="text-[16px] font-normal leading-[24px] text-[#efefef] m-0">
                  Distance shouldn&apos;t split the couch. Open one WatchParty room and share every reaction live.
                </p>
              </div>
              <a
                href="#top"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] no-underline shadow-[0_2px_8px_rgba(0,0,0,0.16)] transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2] shrink-0 self-start md:self-end"
              >
                Launch a watch room
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
