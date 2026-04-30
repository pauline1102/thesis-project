import { Request, Response } from "express";
import { spawn } from "child_process";
import * as model from "../Models/movingplan.model";
import { Relocation } from "@Shared/Relocation";
import { format01Date, formatFullDate } from "@Shared/functions/formatDate";

export async function generateMovingplan(req: Request, res: Response): Promise<void> {
    try {
        const month = req.params.month as string; // With the format 

        // Fetches the relocations for the given month
        const relocations: Relocation[] = await model.getRelocations(month);

        // Formats the fetched relocations to a dot string
        const dot: string = generateDot(month, relocations);

        // Get pdfStream from the spawned dot child_process
        const pdfStream = generatePDF(dot);

        // Make response headers such that the frontend knows that it is receiving a file
        res.setHeader('Content-Type', 'application/pdf');

        // 'attachment' forces a download, 'inline' tries to open in the browser
        res.setHeader('Content-Disposition', 'attachment; filename="movingplan.pdf"');

        // When piping: the data flows from dotProcess.stdout -> res -> User's Browser
        pdfStream.pipe(res);

        // If dotProcess.stdout emits an error, handle it
        pdfStream.on('error', (err) => {
            res.status(500).end();
        });

    } catch (error: any) {
        if (error instanceof Error) {
            res.status(400).json({message: error.message});
        } else {
            res.status(400).json("Unknown error occurred");
        }
    }
}

// These helper functions could maybe be moved to the model- or a service layer?
// Helper function that generates the dot string 
function generateDot(month: string, relocs: Relocation[]): string {

    let dot: string = `digraph dfa { size="11.7,8.3"; rotate=0; rankdir=LR;`;

    // Iterate over each relocation for each desk
    relocs.forEach((reloc: Relocation) => {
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
        if (personNext !== null && personNextFrom === null) {
            dot += (` "in" -> "${deskId}" [label="${personNext}"];`);
        }
    });

    dot += (` label="Relocations for ${format01Date(new Date(month))} | Drawn ${formatFullDate(new Date())}";}`);

    return dot;
}

// Helper function that calls the node child_process to generate the pdf
// https://www.w3schools.com/nodejs/nodejs_child_process.asp
function generatePDF(dot: string) {

    // Start the dot process
    const dotProcess = spawn('dot', ['-Tpdf']);

    // Send the dot string to the spawned dot process
    dotProcess.stdin.write(dot);
    // End the dot process
    dotProcess.stdin.end();

    // Look for errors
    dotProcess.stderr.on('data', (data) => {
        console.error(`DOT Error: ${data}`);
    });

    // Return the stream
    return dotProcess.stdout;
}
