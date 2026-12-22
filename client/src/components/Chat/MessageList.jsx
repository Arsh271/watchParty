
const MessageList = ({roomCode}) => {
  return (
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
  )
}

export default MessageList
