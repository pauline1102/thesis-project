import express from "express";
import { addPlaceholder } from "../Controllers/placeholder.controller";

export const placeholderRouter = express.Router();

/** Routes for the /placeholders endpoint. */

placeholderRouter.post("/", addPlaceholder);