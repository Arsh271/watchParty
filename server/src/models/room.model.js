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
    members:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }],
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
    closedAt:{
        type: Date,
        default: null,
    },
    
},{
    timpestamps: true,
})

const roomModel = mongoose.model("rooms", roomSchema);

export default roomModel;