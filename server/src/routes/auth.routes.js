import express from 'express'
import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import { generateTokens, verifyRefreshToken, verifyAccessToken } from '../utils/auth.utils.js'

const router = express.Router()

//register
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body

    let isUserExists = await User.findOne({ email });

    if(isUserExists) {
        return res.status(400).json({ message: "An account with this email already exists." });
    }

    isUserExists = await User.findOne({ username });

    if(isUserExists) {
        return res.status(400).json({ message: "This username is already taken." });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        passwordHash
    })

    const {accessToken, refreshToken} = generateTokens({userId: newUser._id});
    newUser.refreshToken = refreshToken;

    await newUser.save();

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    return res.status(201).json({
        message: "User registered successfully",
        data: {
            user: {
                name: newUser.username,
                email: newUser.email,
                id: newUser._id,
                accessToken,
            }
        }

    });



})

//me route to get user details
router.get('/me', async (req, res) => {

    const accessToken = req.headers.authorization?.split(' ')[1];

    if(!accessToken) {
        return res.status(401).json({ message: "Access token is required." });
    }

    try{

        const decoded = verifyAccessToken(accessToken);

        const user = await User.findById(decoded.userId);

        if(!user){
            return res.status(404).json({ message: "User not found." });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            data: {
                user: {
                    name: user.username,
                    email: user.email,
                    id: user._id,
                }
            }
        })

    }catch(err){
        return res.status(401).json({ message: "Access token is invalid or expired." });
    }
})

//refresh token
router.post('/refresh-token', async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(401).json({ message: "Please log in again." });
    }

    try{

        const decoded = verifyRefreshToken(refreshToken);

        const user = await User.findById(decoded.userId);

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        if(refreshToken !== user.refreshToken){
            user.refreshToken = null;
            await user.save();
            return res.status(401).json({ message: "Refresh token does not match the active session. Please log in again." });
        }

        const {accessToken, refreshToken: newRefreshToken} = generateTokens({userId: user._id});

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, 
        });

        user.refreshToken = newRefreshToken;
        await user.save();

        res.status(200).json({
            message: "Tokens refreshed successfully",
            data: {
                user: {
                    name: user.username,
                    email: user.email,
                    id: user._id,
                    accessToken,
                }
            }   
        })

    }catch(err){
        return res.status(401).json({ message: "Refresh token is invalid or expired. Please log in again." });
    }
})

// logout
router.post('/logout', async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(401).json({ message: "Refresh token is missing. Please log in again." });
    }

    console.log("Refresh Token:", refreshToken);
    
    try{
        const decoded = verifyRefreshToken(refreshToken);
        const user = await User.findById(decoded.userId);

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        user.refreshToken = null;
        await user.save();

        res.clearCookie('refreshToken');
        return res.status(200).json({ message: "Logged out successfully" });

    }catch(err){
        return res.status(401).json({ message: "Refresh token is invalid or expired. Please log in again." });
    }
})

//login

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+passwordHash');

    if(!user){
        return res.status(404).json({ message: "No account was found with this email address." });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if(!isMatch){
        return res.status(401).json({ message: "The email or password is incorrect." });
    }

    const {accessToken, refreshToken} = generateTokens({userId: user._id});

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
        message: "Login successful",
        data: {
            user: {
                name: user.username,
                email: user.email,
                id: user._id,
                accessToken,
            }
        }   
    })
})

export default router;