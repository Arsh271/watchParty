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
                handleNotifications("success",response)
            })
        }

        const handleRoomState = (data) => {
            setPlaybackState(data.playback)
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
        socket.on("playback-state",handlePlaybackState)
        socket.connect()

        return () => {
            socket.off("connect",handleConnect)
            socket.off("connect_error",handleConnectError)
            socket.off("user-joined",handleNewUser)
            socket.off("room-state",handleRoomState)
            socket.off("playback-state",handlePlaybackState)

            if(socket.connected){
                socket.emit("leave-room",roomCode)
                socket.disconnect()
            }
        }
    },[roomCode, accessToken, enabled])

    const emitPlaybackAction = useCallback(
      (action) => {

        if(!socket.connected){
            toast.error("Not connected to a room")
        }

        socket.emit("playback-update",{roomCode, ...action}, (response) => {

            if(!response.success){
                toast.error(response.message)
            }

        })
        
      },
      [roomCode],
    )

    return {
        hostId,
        playbackState,
        emitPlaybackAction
    }
    

}
