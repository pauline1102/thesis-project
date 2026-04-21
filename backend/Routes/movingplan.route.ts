import express from "express";

import { authenticateToken } from "../middleware/authMiddleware";
import { generateMovingplan } from "../Controllers/movingplan.controller";

export const movingplansRouter = express.Router();

/** Routes for the /movingplans endpoint. */

movingplansRouter.get("/:month", generateMovingplan);