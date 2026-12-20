import { useEffect } from "react";
import { socket } from "../lib/socket.js";


export const useRoomSocket = ({roomCode,accessToken, enabled}) => {

    useEffect(() => {

        if(!roomCode || !accessToken || !enabled){
            return;
        }

        socket.auth = {
            token: accessToken
        }

        socket.connect()

        const handleConnect = () => {
            console.log("Socket connected:", socket.id)

            socket.emit("join-room",roomCode, (response) => {
                console.log("Join room response:", response)
            })
        }

        const handleConnectError = (err) => {
            console.log("Socket connection Error: ",err.message)
        }


        socket.on("connect",handleConnect)
        socket.on("connect_error",handleConnectError)

        return () => {
            socket.off("connect",handleConnect)
            socket.off("connect_error",handleConnectError)

            if(socket.connected){
                socket.emit("leave-room",roomCode)
                socket.disconnect()
            }
        }
    },[roomCode, accessToken, enabled])

}
