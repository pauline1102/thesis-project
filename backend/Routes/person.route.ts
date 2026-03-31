import express from "express";
import { getAllPeople, getPerson } from "../Controllers/person.controller";

export const personRouter = express.Router();

/** Routes for the /persons endpoint. */

personRouter.get("/", getAllPeople);

personRouter.get("/:id", getPerson);
