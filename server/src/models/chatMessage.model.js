import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Room",
        required: true,  
    },
    senderId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User",    
        required: true,
    },
    senderName: {
        type: String,
        required: true, 
    },
    message: {
        type: String,
        required: true,
        trim: true,
    },
   
},{
    timestamps: true,
})

const chatMessageModel = mongoose.model("chatMessages", chatMessageSchema);
export default chatMessageModel;