
const ChatHeader = ({onlineUsers}) => {
  return (
    <div className="px-5 py-4 border-b border-[#efefef] flex items-center justify-between gap-3">
            <div>
                <h2
                    id="room-chat-heading"
                    className="font-display [font-feature-settings:'ss01'_1] text-[20px] font-bold leading-[28px] text-black m-0">
                    Room chat
                </h2>
                <p className="text-[12px] font-normal leading-[20px] text-[#5e5e5e] m-0">
                    WatchParty Room
                </p>
            </div>
            <span className="text-[14px] font-medium leading-[16px] px-3 py-1.5 rounded-[999px] bg-[#efefef] text-black">
                {onlineUsers} online
            </span>
        </div>
  )
}

export default ChatHeader
