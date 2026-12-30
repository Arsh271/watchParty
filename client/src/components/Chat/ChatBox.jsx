
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

const ChatBox = ({ roomCode,messages, userId, userName, onSend, onlineUsers }) => {
    return (
        <aside
            className="lg:col-span-4 bg-white border border-[#e2e2e2] rounded-[14px] flex flex-col h-[520px] lg:h-full lg:min-h-0 overflow-hidden"
            aria-labelledby="room-chat-heading"
        >
            <ChatHeader onlineUsers={onlineUsers} />

            <MessageList roomCode={roomCode} messages={messages} userId={userId} />

            <MessageInput roomCode={roomCode} userId={userId} userName={userName} onSend={onSend} />
        </aside>
    );
};

export default ChatBox;
