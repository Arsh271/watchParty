import nodemailer from "nodemailer";
import config from "../config/config.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS,
    },
});

export const sendVerificationEmail = async (email, otp) => {
    try {
        const info = await transporter.sendMail({
            from: `WatchParty <${config.EMAIL_USER}>`,
            to: email,
            subject: "Verify your WatchParty account",
            html: `
                <div style="font-family: Arial, sans-serif;">
                    <h2>Welcome to WatchParty!</h2>
                    <p>Use the following OTP to verify your email address:</p>

                    <h1 style="letter-spacing: 8px;">
                        ${otp}
                    </h1>

                    <p>This OTP expires in 5 minutes.</p>
                    <p>If you didn't request this, please ignore this email.</p>
                </div>
            `,
        });

        return info;

    } catch (err) {
        console.error("Email sending error:", err.message);
        throw new Error("Unable to send verification email.");
    }
};