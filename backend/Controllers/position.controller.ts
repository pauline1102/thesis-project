import { Request, Response } from "express";
import * as model from "../Models/position.model";
import { Position } from "../../Shared/Position";

/**
 * Retrieves an employee's positions given an ituusername 
 * @param req.params.person The ituusername of the chosen employee
 * @returns 200 with an array of {@link Position} objects on success
 * @returns 400 with an error message on failure
 */
export async function getPositionPerPerson(req: Request, res: Response): Promise<void> {
    const id = req.params.person as string;
  if (id !== undefined) {
    //console.log("Controller ID", id);
    try {
      const positions: Position[] = await model.getPositionsPerPerson(id);
      res.json(positions);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).send(error.message);
      } else {
        res.status(400).send("Unknown error occurred");
      }
    }
  }
}
