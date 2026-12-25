import { randomInt } from "crypto";
import bcrypt from "bcryptjs";

export const generateOTP = () => {

    return randomInt(100000, 1000000).toString()
}

export const hashOtp = (otp) => {
    return bcrypt.hash(otp,10)
}

export const verifyOtp = async (otp, otpHash) => {

    return bcrypt.compare(otp, otpHash)
}