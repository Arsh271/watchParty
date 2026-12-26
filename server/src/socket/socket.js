import {Server} from "socket.io";
import Room from "../models/room.model.js";
import User from "../models/user.model.js"
import { authenticateSocket } from "../middlewares/socketAuth.middleware.js";
import { randomUUID } from "crypto";
import config from "../config/config.js";

export const initializeSocket = async (httpServer) => {

    try{
        const io = new Server(httpServer,{
            cors: {
                origin: [
                    "http://localhost:5173",
                    config.CLIENT_URL
                    ].filter(Boolean),
                    credentials: true
            }
        })

        io.use(authenticateSocket);
        
                    
        const getRoomUserCount = (roomCode) => {
            return io.sockets.adapter.rooms.get(roomCode)?.size || 0
        }

        io.on("connection",(socket) => {

            socket.on("join-room", async  (roomCode, callback) => {
                try{

                    if (typeof roomCode !== "string" || !roomCode.trim()) {
                        return callback?.({ success: false, message: "Invalid room code" });
                    }

                    const normalizedRoomCode = roomCode.trim().toUpperCase();

                    if (
                        socket.data.roomCode &&
                        socket.data.roomCode !== normalizedRoomCode
                    ) {
                        return callback?.({
                            success: false,
                            message: "You are already connected to another room."
                        });
                    }

                    const room = await Room.findOne({
                        roomCode: normalizedRoomCode,
                        status: "active"
                    });

                    if(!room){
                        return callback?.({ success: false, message: "Room not found or is closed." });
                    }

                    const alreadyJoined = socket.rooms.has(normalizedRoomCode)

                    await socket.join(normalizedRoomCode);
                    socket.data.roomCode = normalizedRoomCode;


                    const onlineUsers = getRoomUserCount(normalizedRoomCode)
                    io.to(normalizedRoomCode).emit("room-user-count",{onlineUsers})

                    socket.emit("room-state", {
                        roomCode: normalizedRoomCode,
                        video: room.video,
                        hostId: room.hostId,
                        playbackState: room.playbackState,
                    })

                    if(!alreadyJoined){
                        socket.to(normalizedRoomCode).emit("user-joined", {
                            message: "A new user has joined the room",
                            socketId: socket.id,
                        })
                    }

                    callback?.({success: true , message: "You joined the room successfully."});


                }catch(err){
                    console.error("Error joining room:", err);
                    callback?.({success: false, message: "Unable to join the room."})
                }
            })

            socket.on("send-message", async (payload, callback) => {

                try{

                    const roomCode = socket.data.roomCode;

                    if(typeof payload.message !== "string"){
                        return callback?.({
                            success: false,
                            message: "message need to be string."
                        })
                    }

                    const message = payload?.message?.trim();

                    if(!roomCode || !message){
                        return callback?.({
                            success: false,
                            message: "Room code and message are required"
                        })
                    }


                    if(message.length > 1000){
                        return callback?.({
                            success: false,
                            message: "Message is too long."
                        })
                    }

                    if(!socket.rooms.has(roomCode)){
                        return callback?.({
                            success: false,
                            message: "Join the room again for sending the message!!"
                        })
                    }

                    const room = await Room.findOne({
                        roomCode,
                        status: "active"
                    }).select("_id")

                    if(!room){
                        return callback?.({
                            success: false,
                            message: "room not found"
                        })
                    }

                    const userId = socket.data.user._id
                    const user = await User.findById(userId).select("username");

                    if(!user){
                        return callback?.({
                            success: false,
                            message: "User  not found in room, join again !"
                        })
                    }

                    const savedMessage ={
                        roomId: room._id,
                        senderId: user._id,
                        senderName: user.username,
                        message
                    };

                    const messageForClients = {
                        _id: randomUUID(),
                        roomCode,
                        senderId: user._id,
                        senderName: user.username,
                        message: savedMessage.message,
                        createdAt: new Date()
                    }

                    socket.to(roomCode).emit("new-message",messageForClients)

                    callback?.({
                        success: true,
                        message: "message Sent"
                    })

                }catch(err){
                    console.log("Error sending message:", err)

                    callback?.({
                        success: false,
                        message: "Could not send message"
                    })

                }
            })

            socket.on("leave-room", async (roomCode, callback) => {
                try{

                    if (typeof roomCode !== "string" || !roomCode.trim()) {
                        return callback?.({ success: false, message: "Invalid room code" });
                    }

                    const normalizedRoomCode = roomCode.trim().toUpperCase();

                    await socket.leave(normalizedRoomCode);
                    socket.data.roomCode = null
                    const onlineUsers = getRoomUserCount(normalizedRoomCode)
                    io.to(normalizedRoomCode).emit("room-user-count",{onlineUsers})

                    socket.to(normalizedRoomCode).emit("user-left", {
                        message: "Someone left the room.",
                        socketId: socket.id,
                    })

                }catch(err){
                    console.error("Error leaving room:", err);
                }
            })

            socket.on("playback-action", async(data, callback) => {
                try {

                    const room = await Room.findOne({
                        roomCode: socket.data.roomCode
                    })

                    if(!room){
                        return callback?.({success: false, message: "Room not found"})
                    }

                    if(String(socket.data.user._id) !== String(room.hostId)){
                        return callback?.({success: false, message: "Only the room host can perform this action"})
                    }

                    const allowedActions = ["play", "pause", "seek"];
                    const currentTime = Number(data?.currentTime);

                    if(!allowedActions.includes(data?.action) || !Number.isFinite(currentTime) || currentTime < 0){
                        return callback?.({success: false, message: "Invalid playback action"})
                    }

                    if (typeof data?.isPlaying !== "boolean") {
                        return callback?.({
                            success: false,
                            message: "Invalid playback status"
                        });
                    }

                    if (
                            (data.action === "play" && !data.isPlaying) ||
                            (data.action === "pause" && data.isPlaying)
                        ) {
                            return callback?.({
                                success: false,
                                message: "Inconsistent playback state"
                            });
                        }

                    const playbackState = {
                        currentTime,
                        updatedAt: new Date(),
                        isPlaying: data.isPlaying
                    }

                    room.playbackState = playbackState;
                    await room.save();
                    const sentAt = Date.now()

                    socket.to(socket.data.roomCode).emit("playback-update", {...playbackState, sentAt, action: data.action});

                    callback?.({success: true, message: "Playback synchronized successfully."})
                    
                } catch (err) {
                    console.error("Error handling playback action:", err);
                    callback?.({success: false, message: "Could not update playback"})
                }
            })

            socket.on("disconnecting", () => {

                    const roomCode = socket.data.roomCode;


                    if(!roomCode){
                        return ;
                    }

                    socket.to(roomCode).emit("user-left",{
                        userId: socket.data.user._id,
                        socketId: socket.id,
                        message: "Someone got disconnected."
                    })

                    setTimeout(() => {
                        const onlineUsers = getRoomUserCount(roomCode);

                        io.to(roomCode).emit("room-user-count", {
                            onlineUsers
                        });
                    }, 0);
            })

            socket.on("disconnect", (reason) => {
                console.log("User disconnected:", socket.id, reason);
                
            })

        })

        return io;
    }catch(err){
        console.error("Error initializing socket:", err);

        throw err;
    }


}