import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import useApi from '../hooks/useApi.js'
import { deleteRoom, getMyHostedRooms } from '../services/roomService.js'

const formatCreatedDate = (value) => {
  if (!value) return 'Recently created'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently created'

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function HostedRoomsPage() {
  const api = useApi()
  const [rooms, setRooms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [copiedCode, setCopiedCode] = useState('')
  const [roomToDelete, setRoomToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const copyTimerRef = useRef(null)
  const deleteDialogRef = useRef(null)

  const fetchRooms = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await getMyHostedRooms(api)
      setRooms(response.data?.rooms || [])
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Unable to load your hosted rooms.'
      )
    } finally {
      setIsLoading(false)
    }
  }, [api])

  useEffect(() => {
    let isActive = true

    const initialLoad = async () => {
      try {
        const response = await getMyHostedRooms(api)
        if (isActive) {
          setRooms(response.data?.rooms || [])
          setErrorMessage('')
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error.response?.data?.message || 'Unable to load your hosted rooms.'
          )
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    initialLoad()

    return () => {
      isActive = false
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [api])

  useEffect(() => {
    const dialog = deleteDialogRef.current
    if (!dialog) return

    if (roomToDelete && !dialog.open) {
      dialog.showModal()
    } else if (!roomToDelete && dialog.open) {
      dialog.close()
    }
  }, [roomToDelete])

  const handleCopyCode = async (roomCode) => {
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

      setCopiedCode(roomCode)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedCode(''), 2000)
    } catch {
      setCopiedCode('')
    }
  }

  const handleOpenDeleteDialog = (room) => {
    setDeleteError('')
    setStatusMessage('')
    setRoomToDelete(room)
  }

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return
    setDeleteError('')
    setRoomToDelete(null)
  }

  const handleConfirmDelete = async () => {
    if (!roomToDelete) return

    setIsDeleting(true)
    setDeleteError('')

    try {
      await deleteRoom(api, roomToDelete.roomCode)
      setRooms((prevRooms) =>
        prevRooms.filter((room) => room.roomCode !== roomToDelete.roomCode)
      )
      setStatusMessage(
        `Deleted "${roomToDelete.video?.title || roomToDelete.roomCode}".`
      )
      setRoomToDelete(null)
    } catch (error) {
      setDeleteError(
        error.response?.data?.message || 'Unable to delete room. Please try again.'
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section aria-labelledby="hosted-rooms-heading" className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#efefef]">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3 flex-wrap">
            <h1
              id="hosted-rooms-heading"
              className="font-display [font-feature-settings:'ss01'_1] text-[28px] sm:text-[32px] font-bold leading-[36px] text-black m-0"
            >
              My Hosted Rooms
            </h1>
            {!isLoading && !errorMessage && (
              <span className="inline-flex items-center px-3 py-1 rounded-[999px] bg-[#efefef] text-[13px] font-medium leading-[18px] text-black">
                {rooms.length} active
              </span>
            )}
          </div>
          <p className="text-[15px] font-normal leading-[22px] text-[#5e5e5e] m-0">
            View the watch rooms you are currently hosting and delete them whenever you are done.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRooms}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium leading-[20px] border-0 cursor-pointer transition-colors hover:bg-[#e2e2e2] disabled:opacity-60 disabled:cursor-not-allowed self-start sm:self-auto"
        >
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 3v6h-6" />
          </svg>
          <span>Refresh</span>
        </button>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-[12px] bg-[#efefef] px-4 py-3 text-[14px] text-black"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage('')}
            aria-label="Dismiss message"
            className="bg-transparent border-0 text-[#5e5e5e] cursor-pointer p-1 hover:text-black"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-3" aria-label="Loading hosted rooms">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-[16px] border border-[#efefef] p-5 flex items-center justify-between gap-4 animate-pulse"
            >
              <div className="flex flex-col gap-2.5 flex-1">
                <div className="h-5 w-48 rounded bg-[#efefef]" />
                <div className="h-4 w-36 rounded bg-[#efefef]" />
              </div>
              <div className="h-10 w-24 rounded-full bg-[#efefef]" />
            </div>
          ))}
        </div>
      ) : errorMessage ? (
        <div
          role="alert"
          className="rounded-[16px] border border-red-200 bg-red-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="m-0 text-[15px] text-red-700">{errorMessage}</p>
          <button
            type="button"
            onClick={fetchRooms}
            className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-[999px] bg-black text-white text-[14px] font-medium border-0 cursor-pointer hover:bg-[#282828] self-start sm:self-auto"
          >
            Try again
          </button>
        </div>
      ) : rooms.length === 0 ? (
        <div className="rounded-[16px] border border-[#efefef] bg-[#fafafa] px-6 py-12 flex flex-col items-center text-center gap-4">
          <span
            aria-hidden="true"
            className="w-12 h-12 rounded-full bg-[#efefef] text-black inline-flex items-center justify-center"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="6" width="18" height="14" rx="2" />
              <path d="M3 10h18" />
              <path d="M8 6l2 4" />
              <path d="M14 6l2 4" />
            </svg>
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-[18px] font-semibold text-black">
              No active hosted rooms
            </h2>
            <p className="m-0 text-[14px] text-[#5e5e5e] max-w-[38ch]">
              Rooms you create will show up here so you can jump back in or delete them later.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[999px] bg-black text-white text-[15px] font-medium no-underline transition-colors hover:bg-[#282828]"
          >
            Create a room
          </Link>
        </div>
      ) : (
        <ul className="list-none m-0 p-0 flex flex-col gap-3">
          {rooms.map((room) => {
            const title = room.video?.title || 'Untitled room'
            const isCopied = copiedCode === room.roomCode

            return (
              <li
                key={room._id || room.roomCode}
                className="rounded-[16px] border border-[#e2e2e2] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:border-[#c9c9c9]"
              >
                <div className="flex flex-col gap-2 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="m-0 text-[18px] font-semibold leading-[24px] text-black truncate">
                      {title}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[999px] bg-[#efefef] text-[12px] font-medium text-black">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-black" />
                      Active
                    </span>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap text-[13px] text-[#5e5e5e]">
                    <span className="font-mono text-black bg-[#f5f5f5] border border-[#e2e2e2] rounded-[6px] px-2 py-0.5 text-[12px]">
                      {room.roomCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(room.roomCode)}
                      aria-label={
                        isCopied
                          ? `Copied room code ${room.roomCode}`
                          : `Copy room code ${room.roomCode}`
                      }
                      className="text-[13px] font-medium text-black bg-transparent border-0 p-0 underline underline-offset-2 cursor-pointer hover:text-[#5e5e5e]"
                    >
                      {isCopied ? 'Copied' : 'Copy code'}
                    </button>
                    <span aria-hidden="true">·</span>
                    <span>Created {formatCreatedDate(room.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={`/room/${encodeURIComponent(room.roomCode)}`}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium leading-[20px] no-underline transition-colors hover:bg-[#e2e2e2]"
                  >
                    Open room
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleOpenDeleteDialog(room)}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-white text-red-600 text-[14px] font-medium leading-[20px] border border-red-200 cursor-pointer transition-colors hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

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
              Delete hosted room?
            </h2>
            <p className="text-[14px] leading-[20px] text-[#5e5e5e] m-0 mt-2">
              This will permanently delete{' '}
              <span className="font-semibold text-black">
                {roomToDelete?.video?.title || roomToDelete?.roomCode}
              </span>{' '}
              ({roomToDelete?.roomCode}) and end the session for anyone currently inside.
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
              disabled={isDeleting}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-[#efefef] text-black text-[14px] font-medium border-0 cursor-pointer hover:bg-[#e2e2e2] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[999px] bg-red-600 text-white text-[14px] font-medium border-0 cursor-pointer hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isDeleting ? 'Deleting…' : 'Delete room'}
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
