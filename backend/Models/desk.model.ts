import { pool } from "../db";

import type { Desk } from "../../Shared/Desk";
import type { DeskInfo } from "../../Shared/DeskInfo";
import type { Placement } from "../../Shared/Placement";

/**
 * Fetches all desks
 * @returns An array of {@link Desk} objects
 */
export async function getAllDesks(): Promise<Desk[]> {
  const result = await pool.query<Desk>(
    `SELECT * FROM Desk`
  );
  return result.rows;
}

/**
 * Queries if a desk is available in a given time period 
 * @param potentialPlacement The potential placement specifying deskId and time period
 * @returns True if the desk is available in the potential placement's time period
 */
export async function isDeskAvailable(potentialPlacement: Placement): Promise<boolean> {
  const { deskId, personId, validFrom, validTo }: Placement = potentialPlacement;
  //console.log("isDeskAvailable", DeskId, ValidTo, ValidFrom); 
  const conflict = await pool.query(`SELECT Placement.DeskId, Placement.ValidFrom, Placement.ValidTo
FROM Placement
WHERE Placement.DeskId = $1
AND (
    (Placement.ValidFrom BETWEEN $2 AND $3)
    OR
    ($3 IS NULL AND Placement.ValidFrom <= $2)
    OR
    (Placement.ValidFrom <= $2 AND (Placement.ValidTo >= $2 OR Placement.ValidTo IS NULL OR Placement.ValidTo >= $3))

)
ORDER BY Placement.DeskId, Placement.ValidFrom;`, [deskId, validFrom, validTo],)
  console.log("Conflict desk? ", conflict.rowCount === 0)
  console.log(conflict.rows);
  return conflict.rowCount === 0;
};

/**
 * Fetches information about all desks
 * @returns An array of {@link DeskInfo} objects
 */
export async function getDesksInfo(): Promise<DeskInfo[]> {
  const result = await pool.query<DeskInfo>(
    `SELECT d.Id, d.SpaceId AS "spaceId", s.Department 
    FROM Desk d 
    FULL JOIN Space s ON d.SpaceId = s.Id;`
  );
  return result.rows;
};