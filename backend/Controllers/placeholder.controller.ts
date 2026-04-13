import { Request, Response } from "express";
import * as model from "../Models/placeholder.model";
import { Person } from "../../Shared/Person";

/**
 * Adds a new placeholder
 * @param req.body The placeholder to be added
 * @returns 201 with a created {@link Person} object on success
 * @returns 400 with an error message on failure
 */
export async function addPlaceholder(req: Request, res: Response): Promise<void> {
    try {
        const placeholder: Person = req.body;
        const nameUnique: boolean = await model.placeholderNameUnique(placeholder.fullname);
        if (!nameUnique) {
            res.status(409).json({ error: 'The placeholder already exists in the system' })
            return;
        }
        //console.log("controller: ", placeholder);
        const assignment = await model.createPlaceholder(placeholder);
        res.status(201).json(placeholder);
    } catch (error) {
        if (error instanceof Error) {
            console.log(error);
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

export async function getPlaceholders(req: Request, res: Response): Promise<void> {
    try {
        const placeholders: Person[] = await model.getPlaceholders();
        res.json(placeholders);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

export async function deletePlaceholder(req: Request, res: Response): Promise<void> {
    try {
        const personId = req.params.personId as string;
        const result = await model.deletePlaceholder(personId);
        res.status(200).json(personId);
    } catch (error) {
        if (error instanceof Error) {
            const status = error.message === "Placeholder not found" ? 404 : 400;
            res.status(status).json({ error: error.message });
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}