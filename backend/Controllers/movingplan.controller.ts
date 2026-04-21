import { Request, Response } from "express";
import * as model from "../Models/movingplan.model";
import { Relocation } from "@Shared/Relocation";


export async function generateMovingplan(req: Request, res: Response): Promise<void> {
    try {
        const month: string = String(req.params.month);
        // Fetches the relocations for the given month
        const relocations: Relocation[] = await model.getRelocations(month);

        // Formats the fetched relocations to a dot string
        const dot: string = generateDot(month, relocations);

        res.json(relocations);

    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send(error.message);
        } else {
            res.status(400).send("Unknown error occurred");
        }
    }
}

// These helper functions could maybe be moved to the model- or a service layer?
// Helper function that generates the dot string 
function generateDot(month: string, relocs: Relocation[]): string {

    let dot: string = `digraph dfa { size="11.7,8.3"; rotate=0; rankdir=LR;`;

    // Iterate over each relocation for each desk
    relocs.forEach((reloc: Relocation) => {
        console.log(reloc);
        const { deskId, personNow, personNext, personNowTo, personNextFrom } = reloc;

        // Handle change in desk for personNow
        if (personNow !== null && personNowTo !== null) {
            dot += (` "${String(deskId)}" -> "${personNowTo}" [label="${personNow}"];`);
        } 
        // Handle outgoing people
        if (personNow !== null && personNowTo === null) {
            dot += (` "${String(deskId)}" -> "out" [label="${personNow}"];`);
        }

        // Handle incoming people
        if (personNext !== null && personNextFrom === null ) {
            dot += (` "in" -> "${deskId}" [label="${personNext}"];`);
        }

        // Not necessary since it will appear in personNow
        /* if (personNext !== null && personNextFrom !== null) {
            dot += (` "${personNextFrom}" -> "${deskId}" [label="${personNext}"];`);
        }  */
        

        // The excel logic from Peter
        // It is not entirely working because the in/out is not specified in the table
        /* if(deskId !== personNowTo || personNow !== null) {
            dot += (` "${String(deskId)}" -> "${personNowTo}" [label="${personNow}"];`);
        } 
        if(deskId !== personNextFrom || personNext !== null || personNextFrom === null) {
            dot += (` "${String(personNextFrom)}" -> "${deskId}" [label="${personNext}"];`);
        } */

    });

    dot += (` label="Moves for seating from June Drawn ${Date.now()}";}`);
    console.log(dot);

    return dot;
}

// Helper function that calls the node child_process to generate the pdf
// https://www.w3schools.com/nodejs/nodejs_child_process.asp
async function generatePDF() {

}
