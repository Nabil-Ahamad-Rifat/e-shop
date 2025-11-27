import express from "express";
import { GetCurrentUser } from "../controlers/user.controller.js";
import isAuth from "../middlewares/isAuth.js";

const UserRouter = express.Router();

UserRouter.get("/current",isAuth ,GetCurrentUser);


export default UserRouter;