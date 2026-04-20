import express from "express";
import { exampleGraph } from "../Models/movingplan.model";
import { authenticateToken } from "../middleware/authMiddleware";

export const movingplansRouter = express.Router();

/** Routes for the /movingplans endpoint. */

movingplansRouter.get("/", exampleGraph);