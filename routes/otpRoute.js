import express from "express";

import {
    sendOTPController,
    verifyOTP,
} from "../controller/otpController.js";


const router = express.Router();

router.post("/send",sendOTPController);
router.post("/verify",verifyOTP);

export default router;