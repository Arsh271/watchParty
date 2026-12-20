import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from "react-router";
import { getRoom } from '../services/roomService.js';
import useApi from '../hooks/useApi.js';
import { useRoomSocket } from '../hooks/useRoomSocket.js';
import { useAuthContext } from '../context/AuthContext.jsx';
import { Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import VideoPlayer from '../components/Video/VideoPlayer.jsx';

export function WatchRoomPage() {
  const {roomCode} = useParams()
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)
  const navigate = useNavigate()
  const api = useApi()
  const {accessToken,user} = useAuthContext()
  const [roomReady, setRoomReady] = useState(false)

  useEffect(() => {

    const fetchRoom = async () => {

      try {

        const res = await getRoom(api,roomCode);
        setVideoTitle(res.data.room.video.title)
        setVideoUrl(res.data.room.video.url)
        // console.log(res.data.room.video)
        
      } catch (err) {

        // for now not showing the popUp, just navigating the user.
        console.log(err)
       navigate('/', {replace: true})

    }
  }

  fetchRoom()
  setRoomReady(true)

    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(roomCode)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = roomCode
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }

      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  const { hostId,playbackState, emitPlaybackAction} = useRoomSocket({roomCode,accessToken,enabled: roomReady })

  const isHost =
      Boolean(user?._id && hostId) &&
      String(user._id) === String(hostId);

  const handleleaveRoom =  () => {
    navigate('/', {replace: true})
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <a
        href="#room-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-black focus:text-white focus:px-[18px] focus:py-2.5 focus:rounded-[999px] focus:text-sm focus:font-medium focus:no-underline focus:shadow-[0_2px_8px_rgba(0,0,0,0.16)]"
      >
        Skip to watch room
      </a>
      <ToastContainer
        position="top-left"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
    />
      <header className="sticky top-0 z-30 bg-white border-b border-[#efefef]">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 min-h-[68px] py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleleaveRoom}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2] shrink-0"
              aria-label="Leave room and return to home"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 3L5 8L10 13" />
              </svg>
              <span>Leave</span>
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-black text-white shrink-0"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <polygon points="4,3 4,13 13,8" fill="currentColor" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[16px] font-medium leading-[20px] text-black m-0 truncate">
                  {videoTitle}
                </p>
                <p className="text-[12px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                  Room {roomCode}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[14px] font-medium leading-[16px] inline-flex items-center gap-2 px-3.5 py-2 rounded-[999px] bg-[#efefef] text-black">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-black" />
              Live sync
            </span>

            <button
              type="button"
              onClick={handleCopyCode}
              aria-label={copied ? 'Room code copied' : `Copy room code ${roomCode}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-[#efefef] text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2]"
            >
              {copied ? 'Code copied' : `Code: ${roomCode}`}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split View: Video Left (8 cols), Chat Right (4 cols) */}
      <main id="room-main" tabIndex={-1} className="flex-1 py-6 md:py-8">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Video Stage + Sync Controls */}
          <section className="lg:col-span-8 flex flex-col gap-4" aria-labelledby="video-stage-title">
            <VideoPlayer videoUrl={videoUrl} isHost={isHost} playbackState={playbackState} onPlaybackAction={emitPlaybackAction} />

            {/* Playback & Room Info Card */}
            <div className="bg-[#efefef] rounded-[16px] p-4 sm:p-5 flex flex-col gap-4">
              {/* <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b]"
                  >
                    Play
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
                  >
                    -10s
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-[999px] bg-white text-black text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#efefef] active:bg-[#e2e2e2]"
                  >
                    +10s
                  </button>
                </div>

                <div className="text-[14px] font-medium leading-[16px] text-black tabular-nums bg-white px-4 py-2 rounded-[999px]">
                  00:00 / 00:00
                </div>
              </div> */}

              <div className="pt-3 border-t border-[#e2e2e2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h1
                    id="video-stage-title"
                    className="font-display [font-feature-settings:'ss01'_1] text-[24px] font-bold leading-[32px] text-black m-0 truncate"
                  >
                    {videoTitle}
                  </h1>
                  <p className="text-[14px] font-normal leading-[20px] text-[#5e5e5e] m-0 truncate">
                    Stream: {videoUrl || 'No stream URL provided'}
                  </p>
                </div>
                <span className="text-[14px] font-medium leading-[16px] text-black bg-white px-3.5 py-2 rounded-[999px] shrink-0 self-start sm:self-center">
                  Live: 3 people
                </span>
              </div>
            </div>
          </section>

          {/* RIGHT: Live Room Chat */}
          <aside
            className="lg:col-span-4 bg-white border border-[#e2e2e2] rounded-[16px] flex flex-col h-[520px] lg:h-[620px] overflow-hidden"
            aria-labelledby="room-chat-heading"
          >
            <div className="px-5 py-4 border-b border-[#efefef] flex items-center justify-between gap-3">
              <div>
                <h2
                  id="room-chat-heading"
                  className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px] text-black m-0"
                >
                  Room chat
                </h2>
                <p className="text-[12px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                  WatchParty Room
                </p>
              </div>
              <span className="text-[14px] font-medium leading-[16px] px-3 py-1.5 rounded-[999px] bg-[#efefef] text-black">
                3 online
              </span>
            </div>

            {/* Message Feed */}
            <div
              role="log"
              aria-live="polite"
              aria-label="Room chat messages"
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-white"
            >
              <div className="flex justify-center my-1">
                <span className="text-[12px] font-normal leading-[20px] text-[#5e5e5e] bg-[#f3f3f3] px-3 py-1 rounded-[999px] text-center">
                  Room {roomCode} is ready. Share the code to watch together.
                </span>
              </div>

              <div className="flex items-end gap-2.5 flex-row">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full text-[12px] font-medium inline-flex items-center justify-center shrink-0 bg-[#efefef] text-black"
                >
                  AL
                </span>
                <div className="max-w-[78%] rounded-[16px] px-3.5 py-2.5 bg-[#efefef] text-black">
                  <div className="flex items-baseline justify-between gap-3 mb-0.5">
                    <span className="text-[12px] leading-[20px] font-medium text-[#5e5e5e]">
                      Alex
                    </span>
                    <span className="text-[12px] font-normal leading-[20px] text-[#5e5e5e]">
                      08:14 PM
                    </span>
                  </div>
                  <p className="text-[14px] font-normal leading-[20px] m-0 break-words">
                    Synced up and ready whenever you hit play.
                  </p>
                </div>
              </div>

              <div className="flex items-end gap-2.5 flex-row-reverse">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full text-[12px] font-medium inline-flex items-center justify-center shrink-0 bg-black text-white"
                >
                  YO
                </span>
                <div className="max-w-[78%] rounded-[16px] px-3.5 py-2.5 bg-black text-white">
                  <div className="flex items-baseline justify-between gap-3 mb-0.5">
                    <span className="text-[12px] leading-[20px] font-medium text-[#afafaf]">
                      You
                    </span>
                    <span className="text-[12px] font-normal leading-[20px] text-[#afafaf]">
                      08:15 PM
                    </span>
                  </div>
                  <p className="text-[14px] font-normal leading-[20px] m-0 break-words">
                    Starting the stream in 5 seconds.
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Composer */}
            <form className="p-3 border-t border-[#efefef] bg-white flex items-end gap-2">
              <label htmlFor="room-chat-input" className="sr-only">
                Message room
              </label>
              <div className="flex items-center gap-3 bg-[#efefef] rounded-[8px] px-3.5 py-2 flex-1 min-h-[44px] border-2 border-transparent transition-colors focus-within:bg-white focus-within:border-black">
                <textarea
                  id="room-chat-input"
                  name="message"
                  rows={1}
                  maxLength={1000}
                  placeholder="Write a message..."
                  enterKeyHint="send"
                  className="w-full bg-transparent border-0 outline-none text-[max(1rem,1em)] text-black placeholder:text-[#5e5e5e] resize-none leading-6 max-h-24"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[999px] bg-black text-white text-[16px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#282828] active:bg-[#4b4b4b] shrink-0"
              >
                Send
              </button>
            </form>
          </aside>
        </div>
      </main>
    </div>
  )
}
