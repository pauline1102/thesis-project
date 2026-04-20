import { pool } from "../db";
import type { Placement } from "../../Shared/Placement";
import { PlacementInfoFP } from "@Shared/PlacementInfoFP";

/**
 * Fetches all placements in a given time period
 * @param from The start date of the time period
 * @param to The end date of the time period
 * @returns An array of {@link Placement} objects
 */
export async function getPlacements(from: string, to: string): Promise<Placement[]> {
  const result = await pool.query<Placement>(
    `WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
)
SELECT Desk.Id, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person, Placement.ValidFrom, Placement.ValidTo
FROM Desk LEFT JOIN Placement ON Desk.Id = Placement.DeskId 
FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
WHERE Placement.ValidFrom  < $1 AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= $2)
OR (Placement.DeskId IS NULL AND Employee.ItuUsername IS NULL)
ORDER BY Placement.DeskId, Placement.ValidFrom;`, [to, from],
  );
  return result.rows;
}

/**
 * Fetches all placements in a given time period
 * @param from The start date of the time period
 * @param to The end date of the time period
 * @returns An array of {@link Placement} objects
 */
export async function getTodaysPlacements(floor: string): Promise<PlacementInfoFP[]> {
  console.log("placement.model triggered"); 
  const fl: string = floor; 
  const result = await pool.query<PlacementInfoFP>(
    `
    WITH Placeholders (Fullname, PersonId) AS (
    SELECT Person.Fullname, Placeholder.PersonId FROM 
    Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
    )
    SELECT Placement.PersonId, Placement.DeskId, CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person 
    FROM Placement
    FULL JOIN Guest ON Placement.PersonId = Guest.PersonId 
    FULL JOIN Placeholders ON Placement.PersonId = Placeholders.PersonId
    FULL JOIN Employee ON Placement.PersonId = Employee.PersonId
    WHERE Placement.ValidFrom  < CURRENT_DATE AND (Placement.ValidTo IS NULL OR Placement.ValidTo >= CURRENT_DATE)
    AND Placement.DeskId LIKE $1 || '%';
    `, [fl],
  );
  console.log(result);
  console.log("results", result.rows); 
  return result.rows;
}

/**
 * Inserts a new placement into the database
 * @param placement The placement to insert
 * @returns The inserted {@link Placement} on success
 * @throws {Error} if the insertion fails
 */
export async function createPlacement(placement: Placement): Promise<Placement>{
  const {deskId, personId, validFrom, validTo}: Placement = placement; 
  const res = await pool.query(
    `INSERT INTO Placement (PersonId, DeskId, ValidFrom, ValidTo) VALUES ($1, $2, $3, $4)`, [personId, deskId, validFrom, validTo],
  ); 
  if(res.rowCount === 1){
    return placement; 
  }
  throw new Error('Failed to create placement');
}

/**
 * Updates an existing placement 
 * @param placement The placement to update
 * @returns The updated {@link Placement} on success
 */
export async function updatePlacement(placement: Placement1): Promise<void>{
  const {DeskId, PersonId, ValidFrom, ValidTo}: Placement1 = placement; 
  await pool.query(
    `UPDATE Placement 
    SET ValidTo = $1 
    WHERE PersonId = $2 AND DeskId = $3 AND ValidFrom = $4`, [ValidTo, PersonId, DeskId, ValidFrom],
  );
};

/**
 * Fetches a person's placements 
 * @param personId The personId of the chosen person
 * @returns An array of {@link Placement} objects
 */
export async function getPersonPlacements(personId: string): Promise<Placement[]> {
  const result = await pool.query<Placement>(
    `SELECT personId AS "personId", deskId AS "deskId", validFrom AS "validFrom", validTo AS "validTo" 
    FROM Placement WHERE PersonId = $1`, [personId]
  );
  return result.rows;

};

/**
 * Deletes an existing placement 
 * @param placement The placement to deleted
 */
 type Placement1 = {
    PersonId: string;
    DeskId?: string;
    ValidFrom: string;
    ValidTo: string | null;
}
export async function deletePlacement(placement: Placement1): Promise<void>{
  const {DeskId, PersonId, ValidFrom, ValidTo}: Placement1 = placement; 
  const result = await pool.query(
    `DELETE FROM Placement 
      WHERE PersonId = $1 
      AND DeskId = $2 
      AND ValidFrom = $3`, [PersonId, DeskId, ValidFrom],
  );

  if (result.rowCount === 0) {
    throw new Error("Placement not found"); 
  }
};