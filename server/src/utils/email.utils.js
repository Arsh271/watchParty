import {Resend} from 'resend'
import config from '../config/config.js'


const resend = new Resend(config.RESEND_API_KEY)

export const sendVerificationEmail = async (email, otp) => {

    try {
        const {data, error} = await resend.emails.send({
            from: `WatchParty <onboarding@resend.dev>`,
            to: [email],
            subject: 'Verify your WatchParty account',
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
    
        })
    
        if(error){
            console.error('Resend email error',error);
    
            throw new Error('Unable to send Verification email.')
            
        }
        return data
    } catch (err) {
        console.error('Email sending error',err.message)
    }


}