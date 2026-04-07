import express from "express";
import { addPlaceholder, deletePlaceholder, getPlaceholders } from "../Controllers/placeholder.controller";

export const placeholderRouter = express.Router();

/** Routes for the /placeholders endpoint. */

placeholderRouter.post("/", addPlaceholder);
placeholderRouter.get("/", getPlaceholders);
placeholderRouter.delete("/:personId/", deletePlaceholder);