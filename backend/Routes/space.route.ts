import express from "express";
import { getAllSpaces } from "../Controllers/space.controller";

export const spaceRouter = express.Router(); 

/** Routes for the /spaces endpoint. */

spaceRouter.get("/", getAllSpaces);
