import { Relocation } from "@Shared/Relocation";
import { pool } from "../db";

export async function getRelocations(month: string): Promise<Relocation[]> {
    /*
    * Adds months to the current date
    * @param date "Today's date"
    * @param months Number of months to add to the current one
    * @returns A new date based on the number of months added to today's date
    */
    function addMonthsToDate(date: string, months: number) {
        let new_date = new Date(date);
        new_date.setMonth(new_date.getMonth() + months);
        return new_date.toISOString().split('T')[0];
    }
    const monthPrev = addMonthsToDate(month+"-01", -1);
    const monthNow = month + "-01";
    const monthNext = addMonthsToDate(month+"-01", 1);

    const result = await pool.query(
        `WITH relocations AS (
            SELECT 
                d.Id AS deskId, 
                pl1.PersonId AS personId1, 
                pl2.PersonId AS personId2
            FROM Desk d
            -- Join for current placements
            LEFT JOIN Placement pl1 ON d.Id = pl1.DeskId 
                AND pl1.ValidFrom < $2 
                AND (pl1.ValidTo >= $1 OR pl1.ValidTo IS NULL)
            -- Join for coming placements
            LEFT JOIN Placement pl2 ON d.Id = pl2.DeskId 
                AND pl2.ValidFrom < $3 
                AND (pl2.ValidTo >= $2 OR pl2.ValidTo IS NULL)
            WHERE 
            -- Filter for changes (someone moved in, moved out, or swapped)
                pl1.PersonId IS DISTINCT FROM pl2.PersonId
        )
        SELECT 
            re.deskId AS "deskId",
            pe1.fullname AS "personNow",
            pe2.fullname AS "personNext",
            dest.DeskId AS "personNowTo",
            orig.DeskId AS "personNextFrom"
        FROM relocations re
        -- Get fullname for personNow
        LEFT JOIN Person pe1 ON pe1.id = re.personId1
        -- Get fullname for personNext
        LEFT JOIN Person pe2 ON pe2.id = re.personId2
        -- Find where personNow is going 
        LEFT JOIN Placement dest ON re.personId1 = dest.PersonId
            AND dest.ValidFrom < $3 
            AND (dest.ValidTo >= $2 OR dest.ValidTo IS NULL)
        -- Find where personNext is coming from 
        LEFT JOIN Placement orig ON re.personId2 = orig.PersonId
            AND orig.ValidFrom < $2 
            AND (orig.ValidTo >= $1 OR orig.ValidTo IS NULL);`, [monthPrev, monthNow, monthNext]
    );

    if(result.rowCount===0 || (result.rows[0].personNow === null && result.rows[0].personNext === null)) {
        throw new Error(`No relocations found for ${month}`)
    }

    return result.rows;
}