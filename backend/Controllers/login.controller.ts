import { User } from "@Shared/User";
import * as model from "../Models/login.model";
import { Request, Response } from "express";


export async function loginUser(req: Request, res: Response): Promise<void> {

  try {
    const user: User = req.body; 
    console.log("user", user);
    const userDB: User | null = await model.getUser(user);
    console.log("userDB", userDB);
    if(userDB === undefined) {
        res.status(401).json({message: "User not found"}); 
        return;
    }
    const bcrypt = require('bcrypt');
    bcrypt.compare(user.password_hash, userDB!.password_hash, (err: Error, result: any) => {
      if(err) throw err;
       if (result) {
        console.log('Password is correct!');
         res.status(200).json({ message: "Login successful", user: userDB })
      } else {
        console.log('Password is incorrect.');
        res.status(401).json({message: 'Invalid password'});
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