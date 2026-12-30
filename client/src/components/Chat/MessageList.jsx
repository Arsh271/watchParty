import ReceiverMessage from "./ReceiverMessage"
import SenderMessage from "./SenderMessage"
import SystemMessage from "./SystemMessage"

const MessageList = ({roomCode, messages,userId}) => {
  return (
    <div
            role="log"
            aria-live="polite"
            aria-label="Room chat messages"
            className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3 bg-white scrollbar-hide"
        >
            <SystemMessage roomCode={roomCode} />

            {messages.map((msg) => {
                if(msg.senderId === userId){
                    return <SenderMessage key={msg._id} message={msg} />
                }else{
                    return <ReceiverMessage key={msg._id} message={msg} />
                }
            })}
           
        </div>
  )
}

export default MessageList
