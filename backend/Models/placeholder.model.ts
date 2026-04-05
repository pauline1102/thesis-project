import { pool } from "../db";
import type { Person } from "../../Shared/Person";

/**
 * Inserts a new placeholder into the database
 * @param placeholder The placeholder to insert of type {@link Person}
 * @returns The inserted placeholder of type {@link Person} on success
 */
export async function createPlaceholder(placeholder: Person): Promise<Person> {
    const { id, fullname }: Person = placeholder;
    //console.log("model ", placeholder);

    const res = await pool.query(
    `WITH new_person AS (
        INSERT INTO Person (Fullname)
        VALUES ($1)
        RETURNING Id
    )
    INSERT INTO Placeholder (
        PersonId, 
    )
    SELECT Id FROM new_person;`, [fullname] );
    
    return placeholder;
}