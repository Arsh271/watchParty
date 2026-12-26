import express from 'express'
import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import { generateTokens, verifyRefreshToken, verifyAccessToken } from '../utils/auth.utils.js'
import { generateOTP, hashOtp, verifyOtp } from '../utils/otp.utils.js'
import { consumeVerifiedOtp, deletePendingRegistration, getPendingRegistration, incrementOtpAttempts, storePendingRegistration } from '../utils/redis.utils.js'
import { sendVerificationEmail } from '../utils/email.utils.js'
import config from '../config/config.js'

const router = express.Router()

//register
router.post('/register', async (req, res) => {

    try {
        
        let { username, email, password } = req.body
    
        if (!username || !email || !password) {
    
            return res.status(400).json({
                message: 'Username, email and password are required.'
            })
        }
    
        username = username.trim().toLowerCase();
        email = email.trim().toLowerCase();
    
        if(username.length < 3 || username.length > 20 ){
            return res.status(400).json({
                message: 'username must be between 3 and 20 characters.'
            })
        }
    
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: 'Please provide a valid email address.'
            })
        }
    
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters.'
            })
        }
    
        const existingUser = await User.findOne({
            $or: [{ email },{ username }]
        })
    
        if (existingUser) {
            return res.status(409).json({
                message: existingUser.email === email
                    ? 'An account with this email already exists.'
                    : 'This username is already taken.'
            })
        }
    
        const passwordHash = await bcrypt.hash(password, 10);
        const otp = generateOTP();
        const otpHash = await hashOtp(otp);
    
        const data = {
            username,
            passwordHash,
            otpHash
        }
    
        await storePendingRegistration(email, data);
    
        try {
    
            await sendVerificationEmail(email,otp)
            
        } catch (err) {
            await deletePendingRegistration(email)

            throw err
        }
    
    
        return res.status(200).json({
            message: "Verification email sent successfully. ",
            data: {
               email
            }
    
        });
    } catch (err) {

        return res.status(500).json({
            message: 'Unable to process registration. Please try again.'
        })
        
    }



})

router.post('/verify-otp', async (req, res) => {
    
    try {

        let {email, otp} = req.body

        if(!email || !otp){
            return res.status(400).json({
                message: 'Email and OTP are required.'
            })
        }

        if (typeof email !== 'string' || (typeof otp !== 'string' && typeof otp !== 'number')) {
            return res.status(400).json({
                message: 'Valid email and OTP are required.'
            })
        }

        otp = otp?.toString()

        email = email.trim().toLowerCase();

        const otpRegex = /^\d{6}$/

        if(!otpRegex.test(otp)){
            return res.status(400).json({
                message: ' Please enter a valid 6-digit OTP.'
            })
        }

        const registration = await getPendingRegistration(email)

        if(!registration){
            return res.status(400).json({
                message: 'Registration expired or not found.Please register again.'
            })
        }

        if(Number(registration.attempts) >= 5){

            return res.status(429).json({
                message: 'Too many incorrect attempts. Please request a new OTP.'
            })
        }

        const isValid = await verifyOtp(otp,registration.otpHash)

        if(!isValid){
            const attempts = await incrementOtpAttempts(email)

            if(attempts === -1){
                return res.status(400).json({
                    message: 'Registration expired. Please register again.'
                })
            }

            if(attempts >= 5){
                return res.status(429).json({
                    message: 'Too many incorrect attempts. Please request a new OTP.'
                })
            }

            return res.status(400).json({
                message: `Incorrect OTP. ${5 - attempts} remaining.`
            })
        }

        const consumed = await consumeVerifiedOtp(email, registration.otpHash)

        if(consumed !== 1){
            return res.status(400).json({
                message: 'OTP is no longer valid. Please request a new OTP.'
            })
        }

        const newUser = await User.create({
            username: registration.username,
            email: email,
            passwordHash: registration.passwordHash 
        })

        const {accessToken, refreshToken} = generateTokens({
            userId: newUser._id
        })

        newUser.refreshToken = refreshToken
        await newUser.save()

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            sameSite: config.NODE_ENV === "production" ? "none" : "lax",
            secure: config.NODE_ENV === "production"
        })


        await deletePendingRegistration(email)

        return res.status(201).json({
            message: 'Email verified and registration successful.',
            data: {
                user: {
                    name: newUser.username,
                    email: newUser.email,
                    id: newUser._id,
                    accessToken
                }

            }
        })



        
    } catch (err) {
        console.error('OTP verification error:',err)
        return res.status(500).json({
            message: 'Unable to verify OTP. Please try again.'
        })


        
    }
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
            maxAge: 7*24*60*60*1000,
            sameSite: config.NODE_ENV === "production" ? "none" : "lax",
            secure: config.NODE_ENV === "production"
        })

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

    
    try{
        const decoded = verifyRefreshToken(refreshToken);
        const user = await User.findById(decoded.userId);

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        user.refreshToken = null;
        await user.save();

        res.clearCookie('refreshToken', {
            httpOnly: true,
            sameSite: config.NODE_ENV === "production" ? "none" : "lax",
            secure: config.NODE_ENV === "production"
            });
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
            maxAge: 7*24*60*60*1000,
            sameSite: config.NODE_ENV === "production" ? "none" : "lax",
            secure: config.NODE_ENV === "production"
        })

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