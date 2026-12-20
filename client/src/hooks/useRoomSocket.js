import { useEffect } from "react";
import { socket } from "../lib/socket.js";
import { toast } from "react-toastify";


export const useRoomSocket = ({roomCode,accessToken, enabled}) => {

    useEffect(() => {

        if(!roomCode || !accessToken || !enabled){
            return;
        }

        socket.auth = {
            token: accessToken
        }

        

        const handleConnect = () => {
            console.log("Socket connected:", socket.id)

            socket.emit("join-room",roomCode, (response) => {
                console.log("Join room response:", response)
                handleNotifications("success",response)
            })
        }

        const handleConnectError = (err) => {
            console.log("Socket connection Error: ",err.message)
        }

        const handleNotifications = (type,response) => {
            toast[type](`${response.message}`)
        }

        const handleNewUser = (response) => {
            handleNotifications("info",response)
        }

        socket.on("user-joined",handleNewUser)


        socket.on("connect",handleConnect)
        socket.on("connect_error",handleConnectError)

        socket.connect()

        return () => {
            socket.off("connect",handleConnect)
            socket.off("connect_error",handleConnectError)
            socket.off("user-joined",handleNewUser)

            if(socket.connected){
                socket.emit("leave-room",roomCode)
                socket.disconnect()
            }
        }
    },[roomCode, accessToken, enabled])

}
