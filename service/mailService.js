import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
         user: process.env.EMAIL,
         pass: process.env.EMAIL_PASS,
    }
});

export const sendOTP = async(email,otp)=>{
    await transporter.sendMail({
        from: process.env.EMAIL,
        to:email,
        subject:"OTP Verification",
        html:`
        <h1>Your OTP</h1>
        <h1><b>${otp}</b></h1>
        <h2>expires in 5 minutes<h2/>`
    });
};