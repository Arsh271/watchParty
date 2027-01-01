import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from "react-router";
import { deleteRoom, getRoom } from '../services/roomService.js';
import useApi from '../hooks/useApi.js';
import { useRoomSocket } from '../hooks/useRoomSocket.js';
import { useAuthContext } from '../context/AuthContext.jsx';
import { Slide, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import VideoPlayer from '../components/Video/VideoPlayer.jsx';
import ChatBox from '../components/Chat/ChatBox.jsx';
import { useChat } from '../hooks/useChat.js';

export function WatchRoomPage() {
  const {roomCode} = useParams()
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [roomHostId, setRoomHostId] = useState(null);
  const [copied, setCopied] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isDeletingRoom, setIsDeletingRoom] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const copyTimerRef = useRef(null)
  const roomEndedTimerRef = useRef(null)
  const isHostDeletingRef = useRef(false)
  const deleteDialogRef = useRef(null)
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
        setRoomHostId(res.data.room.hostId || null)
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
      if (roomEndedTimerRef.current) clearTimeout(roomEndedTimerRef.current)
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
  useEffect(() => {
    const dialog = deleteDialogRef.current
    if (!dialog) return

    if (isDeleteDialogOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isDeleteDialogOpen && dialog.open) {
      dialog.close()
    }
  }, [isDeleteDialogOpen])

  const handleRoomEnded = useCallback((data) => {
    if (isHostDeletingRef.current || roomEndedTimerRef.current) return

    setIsDeleteDialogOpen(false)
    toast.info(data?.message || 'The host has ended this room.')

    roomEndedTimerRef.current = setTimeout(() => {
      navigate('/', { replace: true })
    }, 1500)
  }, [navigate])

  const { hostId,playbackState, emitPlaybackAction, isJoined, onlineUsers} = useRoomSocket({
    roomCode,
    accessToken,
    enabled: roomReady,
    onRoomEnded: handleRoomEnded,
  })
  const {messages, sendMessage, clearMessages} = useChat({enabled: isJoined, roomCode})

  const effectiveHostId = hostId || roomHostId
  const isHost =
      Boolean(user?.id && effectiveHostId) &&
      String(user.id) === String(effectiveHostId);

  const handleleaveRoom =  () => {
    navigate('/', {replace: true})
  }

  const handleOpenDeleteDialog = () => {
    setDeleteError('')
    setIsDeleteDialogOpen(true)
  }

  const handleCloseDeleteDialog = () => {
    if (isDeletingRoom) return
    setDeleteError('')
    setIsDeleteDialogOpen(false)
  }

  const handleDeleteRoom = async () => {
    setIsDeletingRoom(true)
    setDeleteError('')
    isHostDeletingRef.current = true

    try {
      await deleteRoom(api, roomCode)
      setIsDeleteDialogOpen(false)
      navigate('/', { replace: true })
    } catch (error) {
      isHostDeletingRef.current = false
      setDeleteError(
        error.response?.data?.message || 'Unable to delete room. Please try again.'
      )
    } finally {
      setIsDeletingRoom(false)
    }
  }

  return (
    <div className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col bg-white text-black">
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
      <header className="sticky top-0 z-30 shrink-0 bg-white border-b border-[#efefef]">
        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 min-h-[60px] py-2 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleleaveRoom}
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2] shrink-0"
              aria-label="Leave room and return to home"
            >
              <svg
                aria-hidden="true"
                width="15"
                height="15"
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
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <polygon points="4,3 4,13 13,8" fill="currentColor" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-medium leading-[18px] text-black m-0 truncate">
                  {videoTitle}
                </p>
                <p className="text-[12px] font-normal leading-[16px] text-[#5e5e5e] m-0">
                  Room {roomCode}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-medium leading-[16px] inline-flex items-center gap-2 px-3 py-2 rounded-[999px] bg-[#efefef] text-black">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-black" />
              Live sync
            </span>

            <button
              type="button"
              onClick={handleCopyCode}
              aria-label={copied ? 'Room code copied' : `Copy room code ${roomCode}`}
              className="inline-flex items-center justify-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2]"
            >
              {copied ? 'Code copied' : `Code: ${roomCode}`}
            </button>

            {isHost && (
              <button
                type="button"
                onClick={handleOpenDeleteDialog}
                className="inline-flex items-center justify-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-[999px] bg-white text-red-600 text-[14px] font-medium leading-[20px] border border-red-200 cursor-pointer transition-colors hover:bg-red-50"
              >
                Delete room
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Split View: Video Left (8 cols), Chat Right (4 cols) */}
      <main id="room-main" tabIndex={-1} className="flex-1 min-h-0 py-3 lg:py-4">
        <div className="w-full h-full max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch lg:min-h-0">
          {/* LEFT: Video Stage + Sync Controls */}
          <section className="lg:col-span-8 flex flex-col gap-3 min-h-0 lg:h-full" aria-labelledby="video-stage-title">
            <VideoPlayer videoUrl={videoUrl} isHost={isHost} playbackState={playbackState} onPlaybackAction={emitPlaybackAction} />

            {/* Playback & Room Info Card */}
            <div className="bg-[#efefef] rounded-[14px] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 shrink-0">
              <div className="min-w-0">
                <h1
                  id="video-stage-title"
                  className="font-display [font-feature-settings:'ss01'_1] text-[18px] font-bold leading-[24px] text-black m-0 truncate"
                >
                  {videoTitle}
                </h1>
                <p className="text-[13px] font-normal leading-[18px] text-[#5e5e5e] m-0 truncate">
                  Stream: {videoUrl || 'No stream URL provided'}
                </p>
              </div>
              <span className="text-[13px] font-medium leading-[16px] text-black bg-white px-3 py-1.5 rounded-[999px] shrink-0 self-start sm:self-center">
                Live: {onlineUsers} people
              </span>
            </div>
          </section>

          {/* RIGHT: Live Room Chat */}
          <ChatBox roomCode={roomCode} messages={messages} userId={user.id} userName={user.name} onSend={sendMessage} onlineUsers={onlineUsers} />
        </div>
      </main>

      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-room-dialog-title"
        className="m-auto w-[min(92dvw,420px)] border-0 rounded-[16px] p-6 bg-white text-black shadow-[0_4px_16px_rgba(0,0,0,0.16)] backdrop:bg-black/55"
        onCancel={(event) => {
          event.preventDefault()
          handleCloseDeleteDialog()
        }}
        onClick={(event) => {
          if (event.target === deleteDialogRef.current) {
            handleCloseDeleteDialog()
          }
        }}
      >
        <div className="flex flex-col gap-4">
          <div>
            <h2
              id="delete-room-dialog-title"
              className="font-display [font-feature-settings:'ss01'_1] text-[22px] font-bold leading-[28px] text-black m-0"
            >
              Delete this room?
            </h2>
            <p className="text-[14px] leading-[20px] text-[#5e5e5e] m-0 mt-2">
              This will permanently delete{' '}
              <span className="font-semibold text-black">
                {videoTitle || roomCode}
              </span>{' '}
              ({roomCode}) and end the watch session for everyone inside.
            </p>
          </div>

          {deleteError && (
            <p role="alert" className="m-0 text-[14px] leading-[20px] text-red-700">
              {deleteError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleCloseDeleteDialog}
              disabled={isDeletingRoom}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium border-0 cursor-pointer hover:bg-[#e2e2e2] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteRoom}
              disabled={isDeletingRoom}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-red-600 text-white text-[14px] font-medium border-0 cursor-pointer hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isDeletingRoom ? 'Deleting…' : 'Delete room'}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}
