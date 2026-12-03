import {Server} from "socket.io";
import Room from "../models/room.model.js";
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
            console.log("New user connected:", socket.id);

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