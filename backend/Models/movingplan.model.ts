import { Relocation } from "@Shared/Relocation";
import { pool } from "../db";

import { attribute as _, Digraph, Subgraph, Node, Edge, toDot } from 'ts-graphviz';
import { toFile, toStream } from 'ts-graphviz/adapter';

export async function exampleGraph() {
    const G = new Digraph();
    const A = new Subgraph('A');
    const node1 = new Node('node1', {
        [_.color]: 'red'
    });
    const node2 = new Node('node2', {
        [_.color]: 'blue'
    });
    const edge = new Edge([node1, node2], {
        [_.label]: 'Edge Label',
        [_.color]: 'pink'
    });

    G.addSubgraph(A);
    A.addNode(node1);
    A.addNode(node2);
    A.addEdge(edge);
    const dot = toDot(G);
    console.log(dot);

    await toFile(dot, "../../moving-plans/", { format: 'pdf' });

}



export async function getRelocations(month: string): Promise<Relocation[]> {
    // Figure out how to get the correct dates from month to input into the query:)

    const result = await pool.query(
        `WITH relocations AS (
            SELECT 
                d.Id AS deskId, 
                pl1.PersonId AS personNow, 
                pl2.PersonId AS personNext
            FROM Desk d
            -- Join for current placements
            LEFT JOIN Placement pl1 ON d.Id = pl1.DeskId 
                AND pl1.ValidFrom < '2026-06-01' 
                AND (pl1.ValidTo >= '2026-05-01' OR pl1.ValidTo IS NULL)
            -- Join for coming placements
            LEFT JOIN Placement pl2 ON d.Id = pl2.DeskId 
                AND pl2.ValidFrom < '2026-07-01' 
                AND (pl2.ValidTo >= '2026-06-01' OR pl2.ValidTo IS NULL)
            WHERE 
            -- Filter for changes (someone moved in, moved out, or swapped)
                pl1.PersonId IS DISTINCT FROM pl2.PersonId
        )
        SELECT 
            re.deskId AS "deskId",
            re.personNow AS "personNow",
            re.personNext AS "personNext",
            dest.DeskId AS "personNowTo",
            orig.DeskId AS "personNextFrom"
        FROM relocations re
        -- Find where personNow is going 
        LEFT JOIN Placement dest ON re.personNow = dest.PersonId
            AND dest.ValidFrom < '2026-07-01' 
            AND (dest.ValidTo >= '2026-06-01' OR dest.ValidTo IS NULL)
        -- Find where personNext is coming from 
        LEFT JOIN Placement orig ON re.personNext = orig.PersonId
            AND orig.ValidFrom < '2026-06-01' 
            AND (orig.ValidTo >= '2026-05-01' OR orig.ValidTo IS NULL);`
    );
    return result.rows;
}