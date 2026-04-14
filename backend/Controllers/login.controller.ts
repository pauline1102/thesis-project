import { User } from "@Shared/User";
import * as model from "../Models/login.model";
import { Request, Response } from "express";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
import { UserPayload } from "@Shared/UserPayload";
import { error } from "console";

const env = process.env.NODE_ENV || "development";
dotenv.config({
  path: path.resolve(__dirname, `../../../.env.${env}`),
});
const secret = process.env.JWT_SECRET;

export async function loginUser(req: Request, res: Response): Promise<void> {
  try {
    const user: User = req.body;
    const userDB: User | null = await model.getUser(user);

    if (userDB === undefined) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    bcrypt.compare(user.password_hash, userDB!.password_hash, (err, result) => {
      if (err) throw err;
      if (result) {
        console.log("Password is correct!");
        const payload: UserPayload = {
          // can always add more stuff, like roles and such to payload here
          email: userDB!.email,
        };

        if (!secret) {
          throw new Error("JWT_SECRET is missing from .evn");
        };
        const token = jwt.sign(payload, secret, {
          expiresIn: "1h",
        });
        console.log(userDB);
        res.status(200).json({ message: "Login successful", token: token });
      } else {
        console.log("Password is incorrect.");
        res.status(401).json({ message: "Invalid password" });
      }
    });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }
}
