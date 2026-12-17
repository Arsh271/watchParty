import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import Room from "../models/room.model.js"

export const authenticateUser = (req, res, next) => {

    try{

        const token = req.headers.authorization.split(" ")[1];

        if(!token){
            return res.status(401).json({message: "Unauthorized"});
        }

        const decoded = jwt.verify(token, config.Access_Token_Secret);

        req.user = {_id: decoded.userId};

        next();
        

    }catch(err){
        res.status(401).json({message: "Unauthorized access, please login."});
    }
}

export const authenticateHost = async (req, res, next) => {
    try{

        const userId = req.user._id;
        const {roomCode} = req.params;

        const room = await Room.findOne({roomCode});

        if(!room){
            return res.status(404).json({message: "room not found"})
        }

        if(room.hostId.toString() !== userId.toString()){
            return res.status(403).json({ message: "Only the host can delete this room" });
        }

        req.room = room;
        next();

        

    }catch(err){
        res.status(401).json({message: "Unauthorized"})
    }
}