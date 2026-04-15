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

export async function placeholderNameUnique(fullname: string): Promise<boolean> {
    const res = await pool.query(
        `SELECT * FROM Placeholder pl
        FULL JOIN Person pe ON pl.personid = pe.id
        WHERE pe.fullname = $1
        AND pl.id IS NOT NULL`, [fullname]
    )
    return res.rowCount === 0;
}


export async function getPlaceholders(): Promise<Person[]> {
    const res = await pool.query(
        `SELECT pe.id, pe.fullname FROM Person pe
        RIGHT JOIN Placeholder pl ON pe.id = pl.personId;`
    );

    return res.rows;
}

/**
 * Deletes a placeholder in the Person and Placeholder tables and all its placements in the Placement table
 * @param personId The personId of the placeholder to be deleted
 */
export async function deletePlaceholder(personId: string): Promise<void> {
    // The client is defined such that the transaction happens on the same client connection from the connection pool because of transaction safety
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM Placeholder WHERE PersonId = $1', [personId]);
        await client.query('DELETE FROM Placement WHERE PersonId = $1', [personId]);
        // Checks if the placeholder to be deleted even exists and therefore got deleted
        const result = await client.query('DELETE FROM Person WHERE Id = $1', [personId]);
        if (result.rowCount === 0) {
            throw new Error("Placeholder not found");
        }
        await client.query('COMMIT');

    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
}
