import { pool } from "../db";
import type { Person } from "../../Shared/Person";

/**
 * Inserts a new placeholder into the database
 * @param placeholder The placeholder to insert of type {@link Person}
 * @returns The inserted placeholder of type {@link Person} on success
 */
export async function createPlaceholder(placeholder: Person): Promise<void> {
    const { id, fullname }: Person = placeholder;
    //console.log("model ", placeholder);

    const res = await pool.query(
        `WITH new_person AS (
            INSERT INTO Person (Fullname)
            VALUES ($1)
            RETURNING Id
        )
        INSERT INTO Placeholder (
            PersonId 
        )
        SELECT Id FROM new_person;`, 
        [fullname]);
}

/**
 * Deletes a placeholder in the Person and Placeholder tables and all its placements in the Placement table
 * @param personId The personId of the placeholder to be deleted
 */
export async function deletePlaceholder(personId: string): Promise<void> {
    const res = await pool.query(
        `DELETE FROM Placeholder
        WHERE PersonId = $1;
        
        DELETE FROM Person
        WHERE PersonId = $1;
        
        DELETE FROM Placement
        WHERE PersonId = $1;`,
        [personId]);
}