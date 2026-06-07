import redis from "../config/redis.js";

export const generateOTP = () =>{
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export const saveOTP = async(email,otp)=>{
    const key = `otp:${email}`; // way to store keys eg - otp:abc@gmail.com

    await redis.set(
        key,
        otp,
        "EX", // expire in 300 seconds
        300
    );
};


export const getOTP = async(email)=>{
    return redis.get(`otp:${email}`); 
}

export const deleteOTP = async(email)=>{
    return redis.del(`otp:${email}`);
};