import {
    generateOTP,
    saveOTP,
    getOTP,
    deleteOTP
} from "../service/otpService.js";

import { sendOTP } from "../service/mailService.js";

export const sendOTPController = async(req,res)=>{
    try{
        const {email} = req.body;

        const otp = generateOTP();

        await saveOTP(email,otp);

        await sendOTP(email,otp);

        return res.status(200).json({
            sucsess:true,
            message:"OTP sent",
        });
    }catch(err){
        return res.status(500).json({
            sucsess:false,
            message:err.message
        });
        console.error(err);
    }
};


export const verifyOTP = async(req,res)=>{
    try{
        const {email,otp} = req.body;

        const storedOTP = await getOTP(email);

        if(!storedOTP) 
            return res.status(400).json({sucsess:false,message:"Invalid OTP"});

        await deleteOTP(email);

        return res.status(200).json({
            sucsess:true,
            message:"OTP Verified"
        });
    }catch(err){
        return res.status(500).json({
            sucsess:false,
            message:err.message,
        });
        console.error(err);
    }
};