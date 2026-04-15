import { Request, Response } from "express";
import * as model from "../Models/guest.model";
import { Person } from "../../Shared/Person";

/**
 * Adds a new guest
 * @param req.body The guest to be added
 * @returns 201 with a created {@link Person} object on success
 * @returns 400 with an error message on failure
 */
export async function addGuest (req: Request, res: Response): Promise<void> {
    try {
        const guest: Person = req.body;
        // Check that the email is unique
        const emailUnique: boolean = await model.guestEmailUnique(String(guest.email));
        if(!emailUnique){
            res.status(409).json({ error: 'The guest email already exists in the system'})
            return;
        }
        console.log("controller: ", guest);
        const assignment = await model.createGuest(guest);
        res.status(201).json(guest);

    } catch (error) {
        if (error instanceof Error) {
            console.log(error);
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

