import jwt from 'jsonwebtoken';
import config from '../config/config.js';

export const authenticateSocket = (socket, next) => {
    try{
        const token = socket.handshake.auth.token;

        if(!token){
            return next(new Error("Unauthorized"));
        }

        const decoded = jwt.verify(token, config.Access_Token_Secret);

        socket.data.user = { _id: decoded.userId };
        
        next();

    }catch(err){
        next(new Error("Unauthorized"));
    }
}