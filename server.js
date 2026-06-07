import express from "express";
import dotenv from "dotenv";

import otpRoute from "./routes/otpRoute.js"
dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/otp",otpRoute);

app.listen(5025,()=>{
    console.log("Server Running on port 5025");
})
