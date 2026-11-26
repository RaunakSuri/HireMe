import express from "express";
import {
  register,
  login,
  updatedProfile,
} from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/profile/update", isAuthenticated, updatedProfile);

export { userRouter };
