import { Request, Response } from "express";
import * as model from "../Models/person.model";
import type { Person } from "../../Shared/Person";
import { PersonShort } from "@Shared/PersonShort";

/**
 * Retrieves information about all people 
 * @returns 200 with an array of {@link Person} objects on success
 * @returns 400 with an error message on failure
 */
export async function getAllPeople(req: Request, res: Response): Promise<void> {
  try {
    const people: Person[] = await model.getAllPeople();
    res.json(people);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }
}

/**
 * Retrieves information about a person given an ituusername or mail if guest
 * @param req.params.id The ituusername/mail of the person to retrieve
 * @returns 200 with a {@link Person} object on success
 * @returns 400 with an error message on failure
 */
export async function getPerson(req: Request, res: Response): Promise<void> {
  const id = req.params.id as string;
  console.log("Controller ID", id);
  if (id !== undefined) {
    try {
      const person: Person = await model.getPerson(id);
      res.json(person);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).send(error.message);
      } else {
        res.status(400).send("Unknown error occurred");
      }
    }
  }
}

export async function getPeopleWOPlacementToday(req: Request,res: Response){
  console.log("getPeopleWOPlacementToday triggered");
  try {
    const people: PersonShort[] = await model.getPeopleWithoutPlacementToday(); 
    res.json(people);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(400).send("Unknown error occurred");
    }
  }

}
