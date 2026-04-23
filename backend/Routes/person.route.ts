import express from "express";
import { getAllPeople, getPerson, getPeopleWOPlacementToday } from "../Controllers/person.controller";

export const personRouter = express.Router();

/** Routes for the /persons endpoint. */

personRouter.get("/", getAllPeople);

// needs to be before the more specific route (/:id), 
// or else 'peopleWoPlac' will be send as the id for the 'getPerson' route
personRouter.get("/peopleWoPlac/", getPeopleWOPlacementToday);

personRouter.get("/:id", getPerson);