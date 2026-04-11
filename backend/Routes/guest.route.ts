import express from "express";
import { addGuest } from "../Controllers/guest.controller";
import { authenticateToken } from "../middleware/authMiddleware";

export const guestRouter = express.Router();

guestRouter.use(authenticateToken);
/** Routes for the /guests endpoint. */

guestRouter.post("/", addGuest);