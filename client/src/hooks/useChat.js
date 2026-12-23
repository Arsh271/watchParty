import {socket} from "../lib/socket.js"
import { useEffect ,useCallback ,useState } from "react"
import { toast } from "react-toastify"


export const useChat = ({enabled,roomCode}) => {

    //Not only storing the content but also the userName n all stuffs...

    const [messages, setMessages] = useState([])
    useEffect(() => {

        if(!enabled) return 

        const handleNewMessage = (response) => {
            setMessages(prev => [...prev,{...response, status: "sent"}])
        }

        socket.on("new-message",handleNewMessage)

        return () => {
            socket.off("new-message",handleNewMessage)
        }



    },[enabled])

    const sendMessage = useCallback(
        (payload) => {


            if(typeof payload?.message !== "string" || !payload.message.trim()){
                return ;
            }

        if(!socket.connected){
            toast.error("Not connected to a room!")
            return {
                success: false,
                message: "Not connected to the server."
            }
        }

        setMessages(prev => [...prev,payload])
        socket.timeout(5000).emit("send-message",{message: payload.message}, (err,response) => {

            const success = !err && response?.success
            
            if(success){
                setMessages((prev) => {
                    return prev.map((msg) => {
                        return msg._id === payload._id
                                ? {...msg, status: "sent"}
                                : msg
                    })
                })
            }else{
                setMessages((prev) => {

                    return prev.map((msg) => {
                        return msg._id === payload._id
                                ? {...msg,status: "failed"}
                                : msg
                    })

                })
            }
        })
    },[])

    const clearMessages = useCallback(
        () => {
            setMessages([])
        },[])

    useEffect(() => {
        setMessages([])
    },[roomCode])

    return {
        messages,
        sendMessage,
        clearMessages
    }
}