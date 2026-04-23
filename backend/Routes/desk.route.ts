import express from "express";
import { getAllDesks, getDeskInfo, getAllDeskFigures } from "../Controllers/desk.controller";

export const deskRouter = express.Router();

/** Routes for the /desks endpoint. */

deskRouter.get("/", getAllDesks);

deskRouter.get("/deskinfo/", getDeskInfo);
deskRouter.get("/deskfigures/", getAllDeskFigures);
