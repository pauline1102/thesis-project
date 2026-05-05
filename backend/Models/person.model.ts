import { pool } from "../db";
import type { Person } from "../../Shared/Person";
import type { Placement } from "../../Shared/Placement";
import { PersonShort } from "@Shared/PersonShort";

/**
 * Fetches all persons
 * @returns An array of {@link Person} objects
 */
export async function getAllPeople(): Promise<Person[]> {
  const result = await pool.query<Person>(
    `SELECT p.Id, p.FullName, e.ItuUsername, e.HoursPerWeek, CONCAT(e.StartDate, g.StartDate) AS StartDate, CONCAT(e.EndDate, g.EndDate) AS EndDate, e.DepartmentHead, e.DepartmentId, g.Email, e.Portrait,
      CASE 
        WHEN e.ItuUsername IS NOT NULL THEN 'Employee'
        WHEN g.PersonId IS NOT NULL THEN 'Guest'
        WHEN ph.PersonId IS NOT NULL THEN 'Placeholder'
        ELSE 'Unknown'
      END AS PersonType
    FROM Person p FULL JOIN Placeholder ph ON ph.PersonId = p.Id
    FULL JOIN Guest g ON p.Id = g.PersonId 
    FULL JOIN Employee e ON p.Id = e.PersonId
    ORDER BY p.Id; `
  );
  return result.rows;
}

/**
 * Fetches a person given an ituusername (employee), fullname (placeholder), or email (guest)
 * @param id An ituusername/fullname/email depending on person type
 * @returns A {@link Person} object
 */
export async function getPerson(id: string): Promise<Person> {
  const result = await pool.query<Person>(
    `SELECT p.Id, p.FullName, e.ItuUsername, e.HoursPerWeek, CONCAT(e.StartDate, g.StartDate) AS StartDate, CONCAT(e.EndDate, g.EndDate) AS EndDate, e.DepartmentHead, e.DepartmentId, g.Email, po.Position, e.Portrait,
      CASE 
          WHEN e.ItuUsername IS NOT NULL THEN 'Employee'
          WHEN g.PersonId IS NOT NULL THEN 'Guest'
          WHEN ph.PersonId IS NOT NULL THEN 'Placeholder'
          ELSE 'Unknown'
      END AS PersonType
      FROM Person p FULL JOIN Placeholder ph ON ph.PersonId = p.Id
      FULL JOIN Guest g ON p.Id = g.PersonId 
      FULL JOIN Employee e ON p.Id = e.PersonId
      FULL JOIN Positions po ON e.ItuUsername = po.ItuUsername
      WHERE e.ItuUsername = $1 OR (p.FullName = $1 AND ph.id IS NOT NULL) OR g.email = $1
      ORDER BY p.Id; `, [id],
  );
  return result.rows[0];
}

/**
 * Queries if a person is available in a given time period 
 * @param potentialPlacement The potential placement specifying personId and time period
 * @returns True if the person is available in the potential placement's time period
 */
export async function isPersonAvailable(potentialPlacement: Placement): Promise<Placement> {
  const { deskId, personId, validFrom, validTo }: Placement = potentialPlacement;
  //console.log("isDeskAvailable", DeskId, ValidTo, ValidFrom); 
  const conflict = await pool.query(`
      SELECT pl.DeskId AS "deskId", pe.fullname AS "personId", pl.ValidFrom AS "validFrom", pl.ValidTo AS "validTo"
      FROM Placement pl
      JOIN Person pe ON pl.PersonId = pe.Id
      WHERE pl.PersonId = $1
        AND (
          -- new period starts before existing ends (or existing is ongoing)
          $2 < COALESCE(pl.ValidTo, 'infinity'::date)
        AND
          -- new period ends after existing starts 
          COALESCE($3, 'infinity'::date) > pl.ValidFrom
        )
      ORDER BY pl.ValidFrom;`, [personId, validFrom, validTo])

  if (conflict.rowCount === 0) {
    return { deskId: "", personId: "", validFrom: "", validTo: "" }
  } else {
    return conflict.rows[0];
  }
};


/**
 * Queries if a person is available in a given time period excluding a specific placement
 * @param potentialPlacement The potential placement specifying personId and time period
 * @returns True if the person is available in the potential placement's time period
 */
export async function isPersonAvailableUpdate(potentialPlacement: Placement): Promise<Placement> {
  const { deskId, personId, validFrom, validTo }: Placement = potentialPlacement;
  const conflict = await pool.query(
    ` SELECT pl.DeskId AS "deskId", pe.fullname AS "personId", pl.ValidFrom AS "validFrom", pl.ValidTo AS "validTo"
      FROM Placement pl
      JOIN Person pe ON pl.PersonId = pe.Id
      WHERE pl.PersonId = $1
        AND (pl.ValidFrom <> $3 AND pl.DeskId <> $2)  -- exclude the row being updated
        AND (
          -- new period starts before existing ends (or existing is ongoing)
          $3 < COALESCE(pl.ValidTo, 'infinity'::date)
        AND
          -- new period ends after existing starts 
          COALESCE($4, 'infinity'::date) > pl.ValidFrom
        )
      ORDER BY pl.ValidFrom;`, [personId, deskId, validFrom, validTo])
  if (conflict.rowCount === 0) {
    return { deskId: "", personId: "", validFrom: "", validTo: "" }
  } else {
    return conflict.rows[0];
  }
};

export async function getPeopleWithoutPlacementToday(): Promise<PersonShort[]> {
  const result = await pool.query(`
    WITH Placeholders (Fullname, PersonId) AS (
      SELECT Person.Fullname, Placeholder.PersonId FROM 
      Placeholder INNER JOIN Person ON Placeholder.PersonId = Person.Id
    )
    SELECT CONCAT (Employee.ItuUsername, Guest.Email, Placeholders.Fullname) as Person
    FROM Person p
    FULL JOIN Guest ON p.id = Guest.PersonId 
    FULL JOIN Placeholders ON p.id = Placeholders.PersonId
    FULL JOIN Employee ON p.id = Employee.PersonId
    LEFT JOIN Placement pl 
      ON p.id = pl.personid
      AND pl.ValidFrom  < CURRENT_DATE AND (pl.ValidTo IS NULL OR pl.ValidTo >= CURRENT_DATE)
    WHERE pl.personid IS NULL; 
    `);
  console.log(result.rows);
  return result.rows;
}
