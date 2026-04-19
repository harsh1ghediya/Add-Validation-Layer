import express from "express";
import userController from "./controllers/userController.js";
import catchAsync from "../../utils/catchAsync.js";
import  { z }  from "zod";

import validate from "../../middlewares/validate.middleware.js";
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
const router = express.Router();

router.post("/login", validate(loginSchema),catchAsync(userController.login));





export default router;
