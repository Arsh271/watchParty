import crypto from "crypto";
import Room from "../models/room.model.js";

export const createRoom = async (req, res) => {
    const { title, url } = req.body;

    try {
        const roomCode = crypto.randomBytes(6).toString("hex").toUpperCase();

        const room = await Room.create({
            roomCode,
            hostId: req.user._id,
            video: {
                title,
                url
            }
        });


        res.status(201).json({
            success: true,
            room,
            message: "Room created successfully",
        });

    } catch (err) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}


export const joinRoom = async (req, res) => {
    const { roomCode } = req.params;

    try {
        const room = await Room.findOne({ roomCode });

        if (!room) {
            return res.status(404).json({ success: false, message: "Room not found" });
        }

        res.status(200).json({
            success: true,
            room,
            message: "Successfully joined the room"
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const getRoom = async (req, res) => {
    const { roomCode } = req.params;

    try {
        const room = await Room.findOne({ roomCode });

        if (!room) {
            return res.status(404).json({ success: false, message: "Room not found" });
        }

        res.status(200).json({
            success: true,
            room,
            message: "Room fetched successfully"
        });
    } catch (err) {
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const deleteRoom = async (req, res) => {

    try {
        const io = req.app.get("io");
        const roomCode = req.room.roomCode
        io.to(roomCode).emit("room-ended",{
            message: "The host has ended this room."
        })

        io.in(roomCode).socketsLeave(roomCode);

        await req.room.deleteOne();

        res.status(200).json({
            success: true,
            message: "Room deleted successfully"
        });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const getMyHostedRooms = async (req, res) => {
    try {
        const rooms = await Room.find({
            hostId: req.user._id,
            status: "active"
        }).select("roomCode video.title createdAt");

        return res.status(200).json({
            success: true,
            rooms,
            message: "Hosted rooms fetched successfully"
        });

    } catch (err) {
        console.error("Error fetching hosted rooms:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};