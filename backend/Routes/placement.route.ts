import express from "express";
import { getAllPlacements, addPlacement,  updatePlacement, getPersonPlacements, deletePlacement  } from "../Controllers/placement.controller";
import { authenticateToken } from "../middleware/authMiddleware";

export const placementRouter = express.Router();

/** Routes for the /placements endpoint. */

placementRouter.get("/range", getAllPlacements);

placementRouter.get("/:personId", getPersonPlacements);

placementRouter.use(authenticateToken);

placementRouter.post("/", addPlacement);

placementRouter.patch("/", updatePlacement);


placementRouter.delete("/", deletePlacement);