import express from "express";
import { addPlaceholder } from "Controllers/placeholder.controller";

export const guestRouter = express.Router();

/** Routes for the /placeholders endpoint. */

guestRouter.post("/", addPlaceholder);