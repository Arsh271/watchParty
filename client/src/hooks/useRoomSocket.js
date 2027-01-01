import { useEffect, useRef, useState, useCallback } from "react";
import { socket } from "../lib/socket.js";
import { toast } from "react-toastify";


export const useRoomSocket = ({roomCode, accessToken, enabled, onRoomEnded}) => {

    const [playbackState, setPlaybackState] = useState(null)
    const [hostId, setHostId] = useState(null)
    const [isJoined, setIsJoined] = useState(false)
    const [onlineUsers, setonlineUsers] = useState(0)
    const onRoomEndedRef = useRef(onRoomEnded)

    useEffect(() => {
        onRoomEndedRef.current = onRoomEnded
    }, [onRoomEnded])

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
                    setIsJoined(false)
                    socket.disconnect()
                    handleNotifications("error", response);
                    return;
                }

                setIsJoined(true)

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
            setIsJoined(false)
            console.log("Socket connection Error: ",err.message)
        }

        const handleNotifications = (type,response) => {
            toast[type](`${response.message}`)
        }

        const handleNewUser = (response) => {
            handleNotifications("info",response)
        }

        const handleDisconnect = () => {
            setIsJoined(false)
        }

        const handleUserLeft = (response) => {
            handleNotifications("info",response)
        }

        const handleRoomUserCount = (data) => {
            setonlineUsers(data.onlineUsers)
        }

        const handleRoomEnded = (data) => {
            setIsJoined(false)
            socket.disconnect()

            if (onRoomEndedRef.current) {
                onRoomEndedRef.current(data)
                return
            }

            toast.info(data?.message || "The host has ended this room.")
        }

        socket.on("user-joined",handleNewUser)


        socket.on("connect",handleConnect)
        socket.on("connect_error",handleConnectError)
        socket.on("room-state",handleRoomState)
        socket.on("playback-update",handlePlaybackState)
        socket.on("disconnect",handleDisconnect)
        socket.on("user-left", handleUserLeft)
        socket.on("room-user-count",handleRoomUserCount)
        socket.on("room-ended",handleRoomEnded)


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
            socket.off("disconnect",handleDisconnect)
            socket.off("user-left",handleUserLeft)
            socket.off("room-user-count",handleRoomUserCount)
            socket.off("room-ended",handleRoomEnded)
            setIsJoined(false)

            if(socket.connected){
                socket.timeout(3000).emit("leave-room",roomCode, () => {
                        socket.disconnect()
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
        emitPlaybackAction,
        isJoined,
        onlineUsers
    }
    

}
