import { useEffect, useState, useCallback } from "react";
import { socket } from "../lib/socket.js";
import { toast } from "react-toastify";


export const useRoomSocket = ({roomCode,accessToken, enabled}) => {

    const [playbackState, setPlaybackState] = useState(null)
    const [hostId, setHostId] = useState(null)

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
                if (!response?.success) {
                    handleNotifications("error", response);
                    return;
                }

                handleNotifications("success", response);
            })
        }

        const handleRoomState = (data) => {
            setPlaybackState(data.playbackState)
            setHostId(data.hostId)
        }

        const handlePlaybackState = (state) => {
            setPlaybackState(state)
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
        socket.on("room-state",handleRoomState)
        socket.on("playback-update",handlePlaybackState)

        if (socket.connected) {
            handleConnect();
        } else {
            socket.connect()
        }

        return () => {
            socket.off("connect",handleConnect)
            socket.off("connect_error",handleConnectError)
            socket.off("user-joined",handleNewUser)
            socket.off("room-state",handleRoomState)
            socket.off("playback-update",handlePlaybackState)

            if(socket.connected){
                socket.emit("leave-room",roomCode, (response) => {
                    if (response?.success) {
                        socket.disconnect()
                    }
                })
            }
        }
    },[roomCode, accessToken, enabled])

    useEffect(() => {
        setPlaybackState(null);
        setHostId(null);
    }, [roomCode, accessToken, enabled]);

    const emitPlaybackAction = useCallback(
      (action) => {

        if(!socket.connected){
            toast.error("Not connected to a room")
            return ;
        }

        socket.emit("playback-action",action, (response) => {

            if(!response.success){
                toast.error(response.message)
            }

        })
        
      },
      [],
    )

    return {
        hostId,
        playbackState,
        emitPlaybackAction
    }
    

}
