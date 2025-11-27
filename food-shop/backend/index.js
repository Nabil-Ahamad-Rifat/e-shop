import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/configs/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./src/routes/auth.routes.js";
import UserRouter from "./src/routes/user.routes.js";

dotenv.config();

const app = express();

// middleware
app.use(express.json());
app.use(cookieParser());

// allow requests from the frontend dev server (adjust origin if needed)
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));

// routes
app.use("/api/auth", authRouter);
app.use("/api/user",UserRouter)

const port = process.env.PORT || 8000;

// connect to DB then start server
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`server is running on port ${port}`);
    });
});


