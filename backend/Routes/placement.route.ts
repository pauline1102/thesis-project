import express from "express";
import { getAllPlacements, addPlacement,  updatePlacement, getPersonPlacements, deletePlacement  } from "../Controllers/placement.controller";

export const placementRouter = express.Router();

/** Routes for the /placements endpoint. */

placementRouter.get("/range", getAllPlacements);

placementRouter.post("/", addPlacement);

placementRouter.patch("/", updatePlacement);

placementRouter.get("/:personId", getPersonPlacements);

placementRouter.delete("/", deletePlacement);