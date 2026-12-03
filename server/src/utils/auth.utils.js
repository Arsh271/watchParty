import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateTokens = ({userId}) => {

    const accessToken = jwt.sign({ userId }, config.Access_Token_Secret, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ userId }, config.Refresh_Token_Secret, { expiresIn: '7d' });

    return { accessToken, refreshToken };
}

export const verifyAccessToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.Access_Token_Secret);   
        return decoded;
    } catch (err) {
        throw new Error("Invalid access token");
    }

}

export const verifyRefreshToken = (token) => {
    try {
        const decoded = jwt.verify(token, config.Refresh_Token_Secret); 
        return decoded;
    } catch (err) {
        throw new Error("Invalid refresh token");
    }
}