import express from "express";
import { getAllPlacements, addPlacement,  updatePlacement, getPersonPlacements, deletePlacement, getTodaysPlacements  } from "../Controllers/placement.controller";
import { authenticateToken } from "../middleware/authMiddleware";

export const placementRouter = express.Router();

/** Routes for the /placements endpoint. */

placementRouter.get("/range", getAllPlacements);

placementRouter.get("/floorplan", getTodaysPlacements)

placementRouter.get("/:personId", getPersonPlacements);

placementRouter.post("/", authenticateToken, addPlacement);

placementRouter.patch("/", authenticateToken, updatePlacement);


placementRouter.delete("/",authenticateToken, deletePlacement);