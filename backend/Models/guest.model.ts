import { pool } from "../db";
import type { Person } from "../../Shared/Person";

/**
 * Inserts a new guest into the database
 * @param guest The guest to insert of type {@link Person}
 * @returns The inserted guest of type {@link Person} on success
 * @throws {Error} if the insertion fails
 */
export async function createGuest(guest: Person): Promise<Person> {
    const { id, fullname, email, startdate, enddate }: Person = guest;
    console.log("model ", guest);

    const res = await pool.query(
    `WITH new_person AS (
        INSERT INTO Person (Fullname)
        VALUES ($1)
        RETURNING Id
    )
    INSERT INTO Guest (
        PersonId, 
        Email, 
        StartDate,
        EndDate
    )
    SELECT Id, $2, $3, $4 FROM new_person;`, [fullname, email, startdate, enddate] );
    
    return guest;
}

export async function guestEmailUnique(email: string): Promise<boolean> {
    const res = await pool.query(
        `SELECT * FROM Guest
        WHERE email = $1`, [email]
    )
    return res.rowCount === 0;
}