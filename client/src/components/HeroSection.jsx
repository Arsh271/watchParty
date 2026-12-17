import { useState } from "react"
import useApi from "../hooks/useApi.js"
import { createRoom, joinRoom } from "../services/roomService.js"
import { useNavigate } from "react-router";

export function HeroSection() {
  const api = useApi()
  const [roomMode, setRoomMode] = useState("create")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const isJoiningRoom = roomMode === "join"
  const navigate = useNavigate()

  const handleCreate = async (e) => {
    e.preventDefault()
    setErrorMessage("")

    const formData = new FormData(e.currentTarget)
    const title = String(formData.get("title") || "").trim()
    const url = String(formData.get("url") || "").trim()

    if (!title || !url) {
      setErrorMessage("Please enter both a room title and video URL.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await createRoom(api, { title, url })
      console.log(response)
      if (response.data.success === false) {
        setErrorMessage(
          response.data.message|| "Unable to create room."
        )
        return
      }
      const room = response.data.room
      if (room) {
        navigate(`/room/${room.roomCode}`)
      }
    } catch (err) {
      setErrorMessage(
      "Unable to create room. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleJoin = async (e) => {
    e.preventDefault()
    setErrorMessage("")

    const formData = new FormData(e.currentTarget)
    const code = String(formData.get("code") || "").trim().toUpperCase()

    if (!code) {
      setErrorMessage("Please enter an invite code.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await joinRoom(api, code)
      if (response.data.success === false) {
        setErrorMessage(
          response.data.message || "Unable to join room."
        )
        return
      }
      const room = response.data.room
      if (room) {
        navigate(`/room/${room.roomCode}`)
      }
    } catch (err) {
      // console.log(err.response.data.message)
      setErrorMessage(
        "Unable to join room. Please check the code."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="top"
      className="bg-white text-black py-12 md:py-20"
      aria-labelledby="hero-heading"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 flex flex-col gap-7">
          <div className="flex flex-col gap-4">
            <h1
              id="hero-heading"
              className="font-display [font-feature-settings:'ss01'_1] text-[clamp(34px,4.5vw,52px)] font-bold leading-[1.18] text-black m-0 max-w-[540px]"
            >
              Watch together, right on beat
            </h1>
            <p className="text-[18px] leading-[26px] text-[#5e5e5e] m-0 max-w-[46ch] font-normal">
              Create a private WatchParty room in seconds, drop in any video link, and keep playback and chat synced across every screen.
            </p>
          </div>

          <ul className="list-none m-0 p-0 flex flex-col gap-3.5 max-w-[460px]">
            <li className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#efefef] text-black inline-flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <polygon points="7,5 7,15 15,10" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-[16px] font-medium leading-[20px] text-black m-0">
                  Real-time playback sync
                </p>
                <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                  Play, pause, and seek stay aligned for everyone in the room.
                </p>
              </div>
            </li>

            <li className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#efefef] text-black inline-flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5.5H16V13.5H8L4 16.5V5.5Z" />
                </svg>
              </span>
              <div>
                <p className="text-[16px] font-medium leading-[20px] text-black m-0">
                  Live chat beside the stream
                </p>
                <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                  React and message friends without leaving the video player.
                </p>
              </div>
            </li>

            <li className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#efefef] text-black inline-flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="8" width="12" height="8" rx="2" />
                  <path d="M7 8V6C7 4.3 8.3 3 10 3C11.7 3 13 4.3 13 6V8" />
                </svg>
              </span>
              <div>
                <p className="text-[16px] font-medium leading-[20px] text-black m-0">
                  Private invite-only codes
                </p>
                <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                  Share one room code—no browser extensions required.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 flex lg:justify-end">
          <div className="w-full max-w-[490px] bg-white rounded-[16px] p-5 sm:p-6 border border-[#efefef] shadow-[0_4px_16px_rgba(0,0,0,0.16)]">
            <div
              className="inline-flex p-1 bg-[#efefef] rounded-[36px] mb-5"
              role="group"
              aria-label="Room action mode"
            >
              <button
                type="button"
                aria-pressed={!isJoiningRoom}
                onClick={() => {
                  setErrorMessage("")
                  setRoomMode("create")
                }}
                className={`min-h-[40px] px-5 py-2 rounded-[36px] text-[16px] font-medium leading-[20px] border-0 cursor-pointer ${isJoiningRoom
                  ? "bg-transparent text-black hover:bg-[#e2e2e2]"
                  : "bg-black text-white"
                  }`}
              >
                Create room
              </button>
              <button
                type="button"
                aria-pressed={isJoiningRoom}
                onClick={() => {
                  setErrorMessage("")
                  setRoomMode("join")
                }}
                className={`min-h-[40px] px-5 py-2 rounded-[36px] text-[16px] font-medium leading-[20px] border-0 cursor-pointer ${isJoiningRoom
                  ? "bg-black text-white"
                  : "bg-transparent text-black hover:bg-[#e2e2e2]"
                  }`}
              >
                Join room
              </button>
            </div>

            <form
              key={roomMode}
              onSubmit={isJoiningRoom ? handleJoin : handleCreate}
              aria-labelledby="hero-form-heading"
              className="flex flex-col gap-4"
            >
              <h2
                id="hero-form-heading"
                className="font-display [font-feature-settings:'ss01'_1] text-[24px] font-bold leading-[32px] text-black m-0"
              >
                {isJoiningRoom ? "Join a watch room" : "Start a watch room"}
              </h2>

              {isJoiningRoom ? (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="room-code" className="text-[14px] font-medium leading-[16px] text-black">
                    Invite code
                  </label>
                  <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-white text-black inline-flex items-center justify-center shrink-0"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <rect x="3" y="5" width="10" height="7" rx="1" stroke="currentColor" />
                        <path d="M6 5V4a2 2 0 0 1 4 0v1" stroke="currentColor" />
                      </svg>
                    </span>
                    <input
                      id="room-code"
                      name="code"
                      type="text"
                      placeholder="Enter invite code"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="done"
                      className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="room-title" className="text-[14px] font-medium leading-[16px] text-black">
                      Room title
                    </label>
                    <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-white text-black inline-flex items-center justify-center shrink-0"
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="8" r="4" fill="currentColor" />
                        </svg>
                      </span>
                      <input
                        id="room-title"
                        name="title"
                        type="text"
                        placeholder="e.g. Friday Night Sci-Fi"
                        enterKeyHint="next"
                        className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="video-url" className="text-[14px] font-medium leading-[16px] text-black">
                      Video URL
                    </label>
                    <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-1.5 min-h-[52px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-white text-black inline-flex items-center justify-center shrink-0"
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <rect x="4" y="4" width="8" height="8" fill="currentColor" />
                        </svg>
                      </span>
                      <input
                        id="video-url"
                        name="url"
                        type="url"
                        placeholder="https://example.com/stream.mp4"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="done"
                        className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] leading-6 text-black placeholder:text-[#5e5e5e]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="pt-1 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting
                    ? "Please wait…"
                    : isJoiningRoom
                      ? "Join room"
                      : "Create room"}
                </button>
                {errorMessage && (
                  <p role="alert" className="m-0 text-[14px] leading-[20px] text-red-700 text-center">
                    {errorMessage}
                  </p>
                )}
                {!isJoiningRoom && (
                  <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] text-center m-0">
                    Have an invite code? Switch to Join room above.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
