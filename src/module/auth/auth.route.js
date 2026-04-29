import { Router } from "express";
import RegisterDto from "./dto/register.dto.js";
import LoginDto from "./dto/login.dto.js";
import validate from "../../common/middlewares/dto.middleware.js";
import {registerHandler, loginHandler} from "./auth.controller.js";

const authRouter = Router()

authRouter.post('/register', validate(RegisterDto), registerHandler)
authRouter.post('/login', validate(LoginDto), loginHandler)

export default authRouter