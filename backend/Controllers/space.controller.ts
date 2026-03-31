import { Request, Response } from "express";
import * as model from "../Models/space.model";
import { Space } from "../../Shared/Space";


/**
 * Retrieves all spaces 
 * @returns 200 with an array of {@link Space} objects on success
 * @returns 400 with an error message on failure
 */
export async function getAllSpaces(req: Request, res: Response): Promise<void> {
  try {
    const spaces: Space[] = await model.getAllSpaces();
    res.json(spaces);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }
}