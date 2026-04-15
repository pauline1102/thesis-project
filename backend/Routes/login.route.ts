/**
 * function/library used for hashing password
 * const bcrypt = require('bcrypt');
> bcrypt.hashSync('<password_to_hash>', 12); 
 */
import { loginUser } from "../Controllers/login.controller";
import express from "express";

export const userRouter = express.Router();

/** Routes for the /persons endpoint. */

userRouter.post("/", loginUser);
