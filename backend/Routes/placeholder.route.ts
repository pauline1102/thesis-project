import express from "express";
import { addPlaceholder, deletePlaceholder, getPlaceholders } from "../Controllers/placeholder.controller";
import { authenticateToken } from "../middleware/authMiddleware";

export const placeholderRouter = express.Router();

/** Routes for the /placeholders endpoint. */

placeholderRouter.post("/", authenticateToken, addPlaceholder);
placeholderRouter.get("/", getPlaceholders);
placeholderRouter.delete("/:personId/", authenticateToken, deletePlaceholder);