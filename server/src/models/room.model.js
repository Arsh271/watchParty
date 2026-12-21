import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    roomCode:{
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    hostId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    status:{
        type: String,
        enum: ["active", "closed"],
        default: "active",
    },
    video:{
        title: {
            type: String,
            required: true,
            trim: true,
        },
        url: {
            type: String,
            required: true,
            trim: true,
        }
    },
    playbackState: {
        action:{
            type: String,
            enum: ["idle", "play", "pause", "seek"],
            default: "idle",
        },
        currentTime:{
            type: Number,
            min: 0,
            default: 0,
        },
        updatedAt:{
            type: Date,
            default: Date.now,
        },
        isPlaying:{
            type: Boolean,
            default: false,
        },
    },
    closedAt:{
        type: Date,
        default: null,
    },
    
},{
    timpestamps: true,
})

const roomModel = mongoose.model("rooms", roomSchema);

export default roomModel;