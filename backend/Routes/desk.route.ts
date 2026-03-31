import express from "express";
import { getAllDesks, getDeskInfo } from "../Controllers/desk.controller";

export const deskRouter = express.Router();

/** Routes for the /desks endpoint. */

deskRouter.get("/", getAllDesks);

deskRouter.get("/deskinfo/", getDeskInfo)
