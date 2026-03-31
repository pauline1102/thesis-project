import { getPositionPerPerson } from "../Controllers/position.controller";
import express from "express";

export const positionRouter = express.Router();

/** Routes for the /positions endpoint. */

positionRouter.get("/:person", getPositionPerPerson);
