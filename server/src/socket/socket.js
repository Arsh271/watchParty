import {Server} from "socket.io";
import Room from "../models/room.model.js";
import User from "../models/user.model.js"
import chatMessage from "../models/chatMessage.model.js"
import { authenticateSocket } from "../middlewares/socketAuth.middleware.js";

export const initializeSocket = async (httpServer) => {

    try{
        const io = new Server(httpServer,{
            cors: {
                origin: "http://localhost:5173",
            }
        })

        io.use(authenticateSocket);

        io.on("connection",(socket) => {

            socket.on("join-room", async  (roomCode, callback) => {
                try{

                    if (typeof roomCode !== "string" || !roomCode.trim()) {
                        return callback?.({ success: false, message: "Invalid room code" });
                    }

                    const normalizedRoomCode = roomCode.trim().toUpperCase();

                    const room = await Room.findOne({
                        roomCode: normalizedRoomCode,
                        status: "active"
                    });

                    if(!room){
                        return callback?.({ success: false, message: "Room not found or is closed." });
                    }

                    await socket.join(normalizedRoomCode);
                    socket.data.roomCode = normalizedRoomCode;

                    socket.emit("room-state", {
                        roomCode: normalizedRoomCode,
                        video: room.video,
                        hostId: room.hostId,
                        // to add playback state lateron.
                    })

                    socket.to(normalizedRoomCode).emit("user-joined", {
                        message: "A new user has joined the room",
                        socketId: socket.id,
                    })

                    callback?.({success: true , message: "User joined the room successfully"});


                }catch(err){
                    console.error("Error joining room:", err);
                }
            })

            socket.on("send-message", async (payload, callback) => {

                try{

                    const roomCode = payload?.roomCode?.trim().toUpperCase();
                    const message = payload?.message.trim();

                    if(!roomCode || !message){
                        return callback?.({
                            success: false,
                            message: "Room code and message are required"
                        })
                    }

                    if(message.length > 1000){
                        callback?.({
                            success: false,
                            message: "Message is too long."
                        })
                    }

                    if(socket.data.roomCode !== roomCode){
                        callback?.({
                            success: false,
                            message: "Join the room before sending the message"
                        })
                    }

                    const room = await Room.findOne({
                        roomCode,
                        status: "active"
                    }).select("_id")

                    if(!room){
                        callback?.({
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

                    const savedMessage = await chatMessage.create({
                        roomId: room._id,
                        senderId: user._id,
                        senderName: user.username,
                        message
                    });

                    const messageForClients = {
                        _id : savedMessage._id,
                        roomCode,
                        senderId: user._id,
                        senderName: user.username,
                        message: savedMessage.message,
                        createdAt: savedMessage.createdAt
                    }

                    io.to(roomCode).emit("new-message",messageForClients)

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

                    socket.to(normalizedRoomCode).emit("user-left", {
                        message: "A user has left the room",
                        socketId: socket.id,
                    })

                }catch(err){
                    console.error("Error leaving room:", err);
                }
            })

            socket.on("disconnecting", () => {

                    const roomCode = socket.data.roomCode;

                    if(!roomCode){
                        return ;
                    }

                    socket.to(roomCode).emit("user-left",{
                        userId: socket.data.user._id,
                        socketId: socket.id
                    })
            })

            socket.on("disconnect", (reason) => {
                console.log("User disconnected:", socket.id, reason);
                
            })

        })

        return io;
    }catch(err){
        console.error("Error initializing socket:", err);
    }


}