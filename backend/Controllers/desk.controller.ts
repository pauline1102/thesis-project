import { Request, Response } from "express";
import * as model from "../Models/desk.model";
import { Desk } from "../../Shared/Desk";
import { DeskInfo } from "../../Shared/DeskInfo";
import { DeskFigure } from "@Shared/DeskFigure";

/**
 * Retrieves information of all desks
 * @returns 200 with an array of {@link DeskInfo} objects on success
 * @returns 400 with an error message on failure
 */
export async function getDeskInfo(req: Request, res: Response): Promise<void> {
  try {
    const desks: DeskInfo[] = await model.getDesksInfo();
    res.json(desks);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }
}

/**
 * Retrieves information of all desks
 * @returns 200 with an array of {@link Desk} objects on success
 * @returns 400 with an error message on failure
 */
export async function getAllDesks(req: Request, res: Response): Promise<void> {
  try {
    const desks: Desk[] = await model.getAllDesks();
    res.json(desks);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }
}

export async function getAllDeskFigures(req: Request, res: Response): Promise<void> {
  try{
    const floor = req.query.floor as string; 
    const deskFigs: DeskFigure[] = await model.getDesksFigures(floor); 
    res.json(deskFigs);
  } catch (error){
    if(error instanceof Error) {
      res.status(400).send(error.message); 
    } else{
      res.status(400).send("Unknown error occurred");
    }
  }
}