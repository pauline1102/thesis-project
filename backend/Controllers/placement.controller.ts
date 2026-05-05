import { Request, Response } from "express";
import * as model from "../Models/placement.model";
import { Placement } from "../../Shared/Placement";
import { isDeskAvailable, isDeskAvailableUpdate } from "../Models/desk.model";
import { isPersonAvailable, isPersonAvailableUpdate } from "../Models/person.model";
import { PlacementInfoFP } from "@Shared/PlacementInfoFP";
import { formatFullDate } from "@Shared/functions/formatDate";

/**
 * Retrieves all placements in a given time period
 * @param req.query.validFrom The start date of the chosen time period
 * @param req.query.validTo The end date of the chosen time period
 * @returns 200 with an array of {@link Placement} objects on success
 * @returns 400 with an error message on failure
 */
export async function getAllPlacements(req: Request, res: Response): Promise<void> {
    try {
        const validFrom = req.query.validFrom as string;
        const validTo = req.query.validTo as string;
        ////console.log(validFrom, validTo)
        const placements: Placement[] = await model.getPlacements(
            validFrom,
            validTo,
        );
        res.json(placements);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

/**
 * Retrieves all placements in a given time period
 * @param req.query.validFrom The start date of the chosen time period
 * @param req.query.validTo The end date of the chosen time period
 * @returns 200 with an array of {@link Placement} objects on success
 * @returns 400 with an error message on failure
 */
export async function getTodaysPlacements(req: Request, res: Response): Promise<void> {
    try {
        const floor = req.query.floor as string;
        console.log("floor", floor);
        const placements: PlacementInfoFP[] = await model.getTodaysPlacements(floor);

        res.json(placements);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}


/**
 * Adds a new placement
 * @param req.body The placement to be added
 * @returns 201 with a created {@link Placement} object on success
 * @returns 409 with an error message on conflict
 * @returns 400 with an error message on failure
 */
export async function addPlacement(req: Request, res: Response): Promise<void> {
    try {
        const placement: Placement = req.body;

        // Checks if the desk and person is available in the given time period
        const deskAvailable = await isDeskAvailable(placement);
        const personAvailable = await isPersonAvailable(placement);
        if (deskAvailable.personId !== "") {
            res.status(409).json({ error: `Desk unavailable: ${deskAvailable.deskId} is already occupied by ${deskAvailable.personId} from ${formatFullDate(deskAvailable.validFrom)} ${deskAvailable.validTo ? 'to ' + formatFullDate(deskAvailable.validTo) : 'onwards'}.` });
            return;
        }
        if (personAvailable.personId !== "") {
            res.status(409).json({ error: `Person unavailable: ${personAvailable.personId} is already seated at desk ${personAvailable.deskId} from ${formatFullDate(personAvailable.validFrom)} ${personAvailable.validTo ? 'to ' + formatFullDate(personAvailable.validTo) : 'onwards'}.` });
            return;
        }
        //console.log(placement); 
        const assignment = await model.createPlacement(placement);
        res.status(201).json(assignment);
    } catch (error) {
        if (error instanceof Error) {
            console.log(error);
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

/**
 * Updates a placement
 * @param req.body The placement to be updated with the new validTo value
 * @returns 200 with an updated {@link Placement} object on success
 * @returns 409 with an error message on conflict
 * @returns 400 with an error message on failure
 */
export async function updatePlacement(req: Request, res: Response): Promise<void> {
    try {
        const placement: Placement = req.body;
        // Checks if the desk and person is available in the given time period
        const deskAvailable = await isDeskAvailableUpdate(placement);
        const personAvailable = await isPersonAvailableUpdate(placement);

        if (deskAvailable.personId !== "") {
            res.status(409).json({ error: `Desk unavailable: ${deskAvailable.deskId} is already occupied by ${deskAvailable.personId} from ${formatFullDate(deskAvailable.validFrom)} ${deskAvailable.validTo ? 'to ' + formatFullDate(deskAvailable.validTo) : 'onwards'}.` });
            return;
        }
        if (personAvailable.personId !== "") {
            res.status(409).json({ error: `Person unavailable: ${personAvailable.personId} is already seated at desk ${personAvailable.deskId} from ${formatFullDate(personAvailable.validFrom)} ${personAvailable.validTo ? 'to ' + formatFullDate(personAvailable.validTo!) : 'onwards'}.` });
            return;
        }

        const assignment = await model.updatePlacement(placement);
        res.status(200).json(assignment);
    } catch (error) {
        console.log("Caught error:", error);
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

/**
 * Retrieves a person's placements given a personId
 * @param req.params.personId The personId of the person to retrieve
 * @returns 200 with an array of {@link Placement} objects on success
 * @returns 400 with an error message on failure
 */
export async function getPersonPlacements(req: Request, res: Response): Promise<void> {
    try {
        const id = req.params.personId as string;
        const placements: Placement[] = await model.getPersonPlacements(id);
        res.status(200).json(placements);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

/**
 * Deletes a placement
 * @param req.body The placement to be deleted
 * @returns 200 on success
 * @returns 400 with an error message on failure
 */
export async function deletePlacement(req: Request, res: Response): Promise<void> {
    try {
        const placement: Placement = req.body;
        await model.deletePlacement(placement);
        res.status(200).json(placement);
    } catch (error) {
        if (error instanceof Error) {
            const status = error.message === "Placement not found" ? 404 : 400;
            res.status(status).json({ error: error.message });
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}