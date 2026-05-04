import { pool } from "../db";

import type { Desk } from "../../Shared/Desk";
import type { DeskInfo } from "../../Shared/DeskInfo";
import type { Placement } from "../../Shared/Placement";
import { DeskFigure } from "@Shared/DeskFigure";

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
export async function isDeskAvailable(potentialPlacement: Placement): Promise<Placement> {
  const { deskId, personId, validFrom, validTo }: Placement = potentialPlacement;
  //console.log("isDeskAvailable", DeskId, ValidTo, ValidFrom); 
  const conflict = await pool.query(`
    SELECT pl.DeskId AS "deskId", pe.fullname AS "personId", pl.ValidFrom AS "validFrom", pl.ValidTo AS "validTo"
    FROM Placement pl
    FULL JOIN Person pe ON pl.PersonId = pe.Id
    WHERE DeskId = $1
    AND (
        (ValidFrom BETWEEN $2 AND $3)
        OR
        ($3 IS NULL AND ValidFrom <= $2)
        OR
        (ValidFrom <= $2 AND (ValidTo >= $2 OR ValidTo IS NULL OR ValidTo >= $3))
    )
    ORDER BY DeskId, ValidFrom;`, [deskId, validFrom, validTo])

  if (conflict.rowCount === 0) {
    return { deskId: "", personId: "", validFrom: "", validTo: "" };
  } else {
    return conflict.rows[0];
  }
};


/**
 * Queries if a desk is available in a given time period 
 * @param potentialPlacement The potential placement specifying deskId and time period
 * @returns True if the desk is available in the potential placement's time period
 */
export async function isDeskAvailableUpdate(potentialPlacement: Placement): Promise<Placement> {
  const { deskId, personId, validFrom, validTo }: Placement = potentialPlacement;
  //console.log("isDeskAvailable", DeskId, ValidTo, ValidFrom); 
  const conflict = await pool.query(`
    SELECT pl.DeskId AS "deskId", pe.fullname AS "personId", pl.ValidFrom AS "validFrom", pl.ValidTo AS "validTo"
    FROM Placement pl
    FULL JOIN Person pe ON pl.PersonId = pe.Id
    WHERE DeskId = $1
    AND ValidFrom != $2
    AND (
        (ValidFrom BETWEEN $2 AND $3)
        OR
        ($3 IS NULL AND ValidFrom <= $2)
        OR
        (ValidFrom <= $2 AND (ValidTo >= $2 OR ValidTo IS NULL OR ValidTo >= $3))
    )
    ORDER BY DeskId, ValidFrom;`, [deskId, validFrom, validTo],)
  if (conflict.rowCount === 0) {
    return { deskId: "", personId: "", validFrom: "", validTo: "" };
  } else {
    return conflict.rows[0];
  }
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

/**
 * Fetches information about all desks
 * @returns An array of {@link DeskInfo} objects
 */
export async function getDesksFigures(floor: string): Promise<DeskFigure[]> {
  const result = await pool.query<DeskFigure>(
    `SELECT d.id, de.color, d.x, d.y, d.rotation 
    FROM Desk d 
    FULL JOIN Space s ON d.SpaceId = s.Id
    JOIN Department de on s.department = de.departmentname
    WHERE d.id LIKE $1 || '%';`, [floor],
  );
  return result.rows;
};