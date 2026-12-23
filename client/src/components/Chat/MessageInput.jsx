import { useState } from "react";
const MessageInput = ({ userName,userId, onSend, roomCode}) => {

    const [message, setMessage] = useState("")

    const sendMessage = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if(!trimmedMessage){
            return;
        }

        const payload = {
            _id: crypto.randomUUID(),
            senderId: userId,
            senderName: userName,
            message: trimmedMessage,
            createdAt: new Date().toISOString(),
            roomCode,
            status: "pending"
        }

        onSend(payload)

        setMessage("")
    }
    return (
        <form 
        onSubmit={sendMessage}
        className="p-3 border-t border-[#efefef] bg-white flex items-end gap-2">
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
                    onKeyDown={(e) => {
                        if(e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing){
                            sendMessage(e);
                        }
                    }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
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
    );
};

export default MessageInput;
