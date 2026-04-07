import express from "express";
import { addGuest } from "../Controllers/guest.controller";

export const guestRouter = express.Router();

/** Routes for the /guests endpoint. */

guestRouter.post("/", addGuest);