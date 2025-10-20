import express from "express";
import { googleAuth, resetpasword, sentotp, signIN, signout, signUP, verifyotp } from "../controlers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/signup", signUP);
authRouter.post("/signin", signIN);
authRouter.get("/signout", signout);
//forget password 
authRouter.post("/send-otp", sentotp);
authRouter.post("/otp-verify", verifyotp);
authRouter.post("/reset-password", resetpasword);
authRouter.post("/google-auth", googleAuth);

export default authRouter;
